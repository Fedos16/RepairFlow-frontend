import { defineStore } from "pinia";
import { ref } from "vue";
import { companyApi } from "../api/companyApi";
import { saveCompany, getCompany, clearCompany } from "@/shared/utils/storage";
import type { Company } from "@/shared/api/types";

export const useCompanyStore = defineStore("company", () => {
    const currentCompany = ref<Company | null>(null);
    const companies = ref<Company[]>([]);

    function initFromStorage() {
        const storedCompany = getCompany();
        if (storedCompany) {
            currentCompany.value = storedCompany;
        }
    }

    async function loadCompany(id: string) {
        const company = await companyApi.getCompany(id);
        currentCompany.value = company;
        saveCompany(company);
    }

    function setCurrentCompany(company: Company) {
        currentCompany.value = company;
        saveCompany(company);
    }

    function clearCurrentCompany() {
        currentCompany.value = null;
        clearCompany();
    }

    return {
        currentCompany,
        companies,
        initFromStorage,
        loadCompany,
        setCurrentCompany,
        clearCurrentCompany,
    };
});
