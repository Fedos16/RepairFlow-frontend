import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";
import { authGuard, guestGuard } from "@/entities/session";

const routes: RouteRecordRaw[] = [
    {
        path: "/",
        redirect: "/dashboard",
    },
    {
        path: "/login",
        name: "login",
        component: () => import("@/pages/login"),
        beforeEnter: guestGuard,
    },
    {
        path: "/register",
        name: "register",
        component: () => import("@/pages/register"),
        beforeEnter: guestGuard,
    },
    {
        path: "/dashboard",
        name: "dashboard",
        component: () => import("@/pages/dashboard"),
        beforeEnter: authGuard,
    },
    {
        path: "/clients",
        name: "clients",
        component: () => import("@/pages/clients"),
        beforeEnter: authGuard,
    },
    {
        path: "/work-objects",
        name: "work-objects",
        component: () => import("@/pages/work-objects"),
        beforeEnter: authGuard,
    },
    {
        path: "/projects",
        name: "projects",
        component: () => import("@/pages/projects"),
        beforeEnter: authGuard,
    },
    {
        path: "/:pathMatch(.*)*",
        name: "not-found",
        component: () => import("@/pages/not-found"),
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
