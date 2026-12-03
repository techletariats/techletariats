import type { Project } from "@/lib/projects";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/atoms/button";

const newTab = <span className="sr-only"> (opens in a new tab)</span>;

/**
 * One project: its link preview image, name, status, what it is, and where
 * to go. The whole card opens the site; "See the code" sits above that link.
 * Same pattern as the game cards on jadeallencook.com/games.
 */
export function ProjectCard({ project }: { project: Project }) {
    return (
        <div className="relative flex h-full flex-col gap-4 rounded-xl bg-card p-2 text-card-foreground ring-1 ring-foreground/10 transition-shadow focus-within:ring-3 focus-within:ring-ring hover:shadow-md">
            <Image
                src={project.image}
                alt=""
                sizes="(min-width: 768px) 480px, 100vw"
                className="h-auto w-full rounded-lg"
            />
            <div className="flex flex-1 flex-col gap-3 px-3 pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-heading text-xl font-semibold">
                        {project.name}
                    </h2>
                    <span className="rounded-full border border-control px-2.5 py-0.5 text-xs">
                        {project.status}
                    </span>
                </div>
                <p className="leading-relaxed text-muted-foreground">
                    {project.description}
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
                    <Button asChild size="lg" className="min-h-10 px-4">
                        <a
                            href={project.siteUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="outline-none after:absolute after:inset-0 after:rounded-xl"
                        >
                            Visit {project.name}
                            <ExternalLink aria-hidden />
                            {newTab}
                        </a>
                    </Button>
                    <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="relative z-10 inline-flex items-center gap-1 rounded-md text-sm font-medium underline underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
                    >
                        See the code
                        <ExternalLink aria-hidden className="size-3.5" />
                        <span className="sr-only">{` for ${project.name} (opens in a new tab)`}</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
