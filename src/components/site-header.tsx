import logo from "@/app/icon.png";
import { DISCORD_URL, SITE_NAME } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/atoms/button";

const linkClass =
    "rounded-md px-2 py-1 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none";

/** Top bar on every page: the logo and name, Projects, and the Discord. */
export function SiteHeader() {
    return (
        <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
            <div className="mx-auto flex min-h-14 max-w-6xl flex-wrap items-center gap-2 px-4 py-2">
                <Link
                    href="/"
                    className="flex shrink-0 items-center gap-2 rounded-md font-heading text-lg font-semibold tracking-tight focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
                >
                    <Image
                        src={logo}
                        alt=""
                        width={28}
                        height={28}
                        className="rounded-md"
                    />
                    {SITE_NAME}
                </Link>
                <nav aria-label="Main" className="ms-auto">
                    <ul className="flex flex-wrap items-center gap-2">
                        <li>
                            <Link href="/projects" className={linkClass}>
                                Projects
                            </Link>
                        </li>
                        <li>
                            <Button asChild size="sm">
                                <a
                                    href={DISCORD_URL}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Join the Discord
                                    <span className="sr-only">
                                        {" "}
                                        (opens in a new tab)
                                    </span>
                                </a>
                            </Button>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
