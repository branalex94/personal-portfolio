
export interface EducationInfo {
    institution: string;
    degree: string;
    duration: string;
    location: string;
    description?: string;
}

export interface WorkExperienceInfo {
    company: string;
    role: string;
    duration: string;
    location: string;
    tasks: string[];
}

export interface PersonalProjectInfo {
    name: string;
    description: string;
    skillsRequired: string[];
    duration: string;
    repoLink: string;
    siteUrl?: string;
    imgSrc?: string;
}