"use client";

import { EducationInfo, PersonalProjectInfo, WorkExperienceInfo } from "../model";
import { useLanguageStore } from "../stores/languageStore";
import { getDataFromLanguage } from "../utils/languageResolver";

export const usePresentationText = () => {
    const language = useLanguageStore(state => state.language);
    return getDataFromLanguage<string>(language, "presentationText");
};

export const useEducationInfo = () => {
    const language = useLanguageStore(state => state.language);
    return getDataFromLanguage<EducationInfo[]>(language, "educationInfo");
}

export const useWorkExperienceInfo = () => {
    const language = useLanguageStore(state => state.language);
    return getDataFromLanguage<WorkExperienceInfo[]>(language, "workExperienceInfo");
}

export const usePersonalProjectsInfo = () => {
    const language = useLanguageStore(state => state.language);
    return getDataFromLanguage<PersonalProjectInfo[]>(language, "personalProjectsInfo");
}

export const useDescriptiveText = () => {
    const language = useLanguageStore(state => state.language);
    const texts: Record<string, string> = {
        description: getDataFromLanguage<string>(language, "description"),
        institution: getDataFromLanguage<string>(language, "institution"),
        degree: getDataFromLanguage<string>(language, "degree"),
        location: getDataFromLanguage<string>(language, "location"),
        duration: getDataFromLanguage<string>(language, "duration"),
        company: getDataFromLanguage<string>(language, "company"),
        role: getDataFromLanguage<string>(language, "role"),
        name: getDataFromLanguage<string>(language, "name"),
        repository: getDataFromLanguage<string>(language, "repository"),
        website: getDataFromLanguage<string>(language, "website")
    };
    return texts;
}