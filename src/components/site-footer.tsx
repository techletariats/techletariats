import type { BuildInfo } from "@/lib/build-info";
import { DISCORD_URL, GITHUB_URL, SITE_NAME } from "@/lib/site";

const linkClass = "underline underline-offset-4 hover:text-foreground";

/** Bottom of every page: the tagline, Discord, GitHub and the running commit. */
export function SiteFooter({ build }: { build?: BuildInfo }) {
    return (
        <footer className="border-t">
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                <p>{SITE_NAME} · From code to community</p>
                <p>
                    <a
                        href={DISCORD_URL}
                        target="_blank"
                        rel="noreferrer"
                        className={linkClass}
                    >
                        Discord
                    </a>
                    {" · "}
                    <a
                        href={GITHUB_URL}
                        target="_blank"
                        rel="noreferrer"
                        className={linkClass}
                    >
                        GitHub
                    </a>
                    {build && (
                        <>
                            {" · "}
                            {build.commit && build.commitUrl ? (
                                <a
                                    href={build.commitUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`Build ${build.commit}`}
                                    className={`font-mono text-xs ${linkClass}`}
                                >
                                    {build.commit}
                                </a>
                            ) : (
                                <span className="font-mono text-xs">dev</span>
                            )}
                        </>
                    )}
                </p>
            </div>
        </footer>
    );
}
