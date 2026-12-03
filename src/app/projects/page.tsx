import { PROJECTS } from "@/lib/projects";
import { DISCORD_URL } from "@/lib/site";
import type { Metadata } from "next";

import { Button } from "@/components/atoms/button";
import { ProjectCard } from "@/components/project-card";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "Tools Techletariats is building for mutual aid and accountability. Every one welcomes new contributors."
};

export default function ProjectsPage() {
    return (
        <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-16">
            <section
                aria-labelledby="projects"
                className="flex max-w-3xl flex-col gap-4"
            >
                <h1
                    id="projects"
                    className="font-heading text-4xl font-semibold tracking-tight"
                >
                    Projects
                </h1>
                <p className="text-lg leading-relaxed text-muted-foreground">
                    Tools we&apos;re building for mutual aid and accountability.
                    Every one is open source and welcomes new contributors,
                    whatever your experience. The Discord is the place to start.
                </p>
                <div>
                    <Button asChild size="lg" className="min-h-10 px-4">
                        <a href={DISCORD_URL} target="_blank" rel="noreferrer">
                            Join the Discord
                            <span className="sr-only">
                                {" "}
                                (opens in a new tab)
                            </span>
                        </a>
                    </Button>
                </div>
            </section>
            <ul className="grid gap-4 md:grid-cols-2">
                {PROJECTS.map((p) => (
                    <li key={p.id}>
                        <ProjectCard project={p} />
                    </li>
                ))}
            </ul>
        </div>
    );
}
