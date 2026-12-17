export type ProjectStatus = "producao" | "desenvolvimento";

export type ProjectCategory = "Full Stack" | "Landing Page" | "Sistema";

export type Projects = {
    slug: string;
    img: string;
    imgAlt?: string;
    title: string;
    projectType: ProjectCategory;
    status: ProjectStatus;
    description: string;
    bullets: string[];
    link?: string;
    github?: string;
    featured: boolean;
    caseStudy?: {
        context: string;
        challenge: string;
        solution: string;
        highlights: string[];
        role: string;
    };
}

export type ProjectsListProps = {
    data : Projects[];
}

export type ProjectsProps = {
    projects : Projects;
}

export type Certificates = {
    img : string;
    title: string;
    institution : string;
    year : string;
    link : string;
}

export type CertificatesListProps = {
    data : Certificates[];
}

export type CertificatesProps = {
    certificates : Certificates;
}
