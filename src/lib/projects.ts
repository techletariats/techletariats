// Projects shown on /projects. Data only: no React components.
import communalistsImage from "@/assets/projects/communalists.jpg";
import fedbookImage from "@/assets/projects/fedbook.jpg";
import type { StaticImageData } from "next/image";

export interface Project {
    id: string;
    name: string;
    /** One or two plain sentences for someone who's never heard of it. */
    description: string;
    status: "Live" | "In progress";
    siteUrl: string;
    codeUrl: string;
    /**
     * The project's own link-preview image (1200×630). Communalists draws its
     * on request: save /api/share-cards/site/en. Fedbook's is
     * src/app/opengraph-image.jpg in its repo.
     */
    image: StaticImageData;
}

export const PROJECTS: Project[] = [
    {
        id: "communalists",
        name: "Communalists",
        description:
            "A platform for mutual aid networks. Groups set up an organization and run it with tools built for mutual aid, like requests, a lending library and calendars, in English, Spanish, Vietnamese and Chinese.",
        status: "Live",
        siteUrl: "https://communalists.com",
        codeUrl: "https://github.com/jadeallencook/communalists",
        image: communalistsImage
    },
    {
        id: "fedbook",
        name: "Fedbook",
        description:
            "An accountability index of police and other government employees. Every profile links to the news, video and records it's based on, and reviews are on the way.",
        status: "In progress",
        siteUrl: "https://www.fedbook.org",
        codeUrl: "https://github.com/techletariats/fedbook",
        image: fedbookImage
    }
];
