import { API_BASE_URL } from "../config";
import { getTokens, saveTokens, clearAll } from "../utils/storage";
import type { ApiError } from "./types";

class ApiClient {
    private baseURL: string;
    private isRefreshing = false;
    private refreshPromise: Promise<any> | null = null;

    constructor(baseURL: string) {
        this.baseURL = baseURL;
    }

    private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
        const { accessToken } = getTokens();

        const headers: HeadersInit = {
            "Content-Type": "application/json",
            ...options.headers,
        };

        // Добавляем Authorization header если есть токен
        if (accessToken && !endpoint.includes("/auth/login") && !endpoint.includes("/auth/register")) {
            headers["Authorization"] = `Bearer ${accessToken}`;
        }

        // Добавляем X-Company-Id если есть (будет добавлено позже)
        // const company = getCompany()
        // if (company) {
        //   headers['X-Company-Id'] = company.id
        // }

        const url = `${this.baseURL}${endpoint}`;

        try {
            const response = await fetch(url, {
                ...options,
                headers,
            });

            // Если 401 и это не login/register - пробуем refresh
            if (response.status === 401 && !endpoint.includes("/auth/login") && !endpoint.includes("/auth/register")) {
                return await this.handleUnauthorized(endpoint, options);
            }

            if (!response.ok) {
                const error: ApiError = await response.json();
                throw new Error(error.message || `HTTP ${response.status}`);
            }

            return await response.json();
        } catch (error: any) {
            console.error("API Error:", error);
            throw error;
        }
    }

    private async handleUnauthorized<T>(endpoint: string, options: RequestInit): Promise<T> {
        // Если уже идет refresh - ждем его
        if (this.isRefreshing && this.refreshPromise) {
            await this.refreshPromise;
            return this.request(endpoint, options);
        }

        // Начинаем refresh
        this.isRefreshing = true;
        this.refreshPromise = this.refreshTokens();

        try {
            await this.refreshPromise;
            // Повторяем исходный запрос с новым токеном
            return await this.request(endpoint, options);
        } catch (error) {
            // Если refresh не удался - разлогиниваем
            clearAll();
            window.location.href = "/login";
            throw error;
        } finally {
            this.isRefreshing = false;
            this.refreshPromise = null;
        }
    }

    private async refreshTokens(): Promise<void> {
        const { refreshToken, sessionId } = getTokens();

        if (!refreshToken || !sessionId) {
            throw new Error("No refresh token");
        }

        const response = await fetch(`${this.baseURL}/auth/refresh`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refreshToken, sessionId }),
        });

        if (!response.ok) {
            throw new Error("Refresh failed");
        }

        const data = await response.json();
        saveTokens({
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
            sessionId: data.sessionId,
        });
    }

    async get<T>(endpoint: string, options?: RequestInit): Promise<T> {
        return this.request<T>(endpoint, { ...options, method: "GET" });
    }

    async post<T>(endpoint: string, data?: any, options?: RequestInit): Promise<T> {
        return this.request<T>(endpoint, {
            ...options,
            method: "POST",
            body: data ? JSON.stringify(data) : undefined,
        });
    }

    async put<T>(endpoint: string, data?: any, options?: RequestInit): Promise<T> {
        return this.request<T>(endpoint, {
            ...options,
            method: "PUT",
            body: data ? JSON.stringify(data) : undefined,
        });
    }

    async delete<T>(endpoint: string, options?: RequestInit): Promise<T> {
        return this.request<T>(endpoint, { ...options, method: "DELETE" });
    }

    async patch<T>(endpoint: string, data?: any, options?: RequestInit): Promise<T> {
        return this.request<T>(endpoint, {
            ...options,
            method: "PATCH",
            body: data ? JSON.stringify(data) : undefined,
        });
    }
}

export const apiClient = new ApiClient(API_BASE_URL);
