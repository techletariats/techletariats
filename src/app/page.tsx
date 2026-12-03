import { DISCORD_URL } from "@/lib/site";
import Link from "next/link";

import { Button } from "@/components/atoms/button";
import { Card } from "@/components/atoms/card";

// The collective's own words, from the original homepage.
const WHAT_WE_DO = [
    {
        title: "Grow Your Technical Skills While Strengthening Community",
        body: "Learning technical skills shouldn't require thousands of dollars or years of gatekeeping. At Techletariats, we provide guidance, mentorship, and real-world experience through community-driven projects. Instead of simulated bootcamp exercises, contributors work directly on meaningful tools and digital resources for mutual aid organizations. Whether you're new to tech or refining your craft, you'll gain practical experience, collaborate with others, and see your work make a tangible difference in the community."
    },
    {
        title: "Free Technical Support for People-Powered Organizations",
        body: "Mutual aid groups do essential work — feeding communities, offering shelter, organizing care — but many lack access to reliable digital tools. Techletariats partners with these organizations to provide free support in web development, design, video, and other technical needs. Our contributors gain hands-on experience while helping grassroots groups build stronger, more connected networks. We believe technology should serve collective liberation, not corporate interests — and that starts with empowering the people already doing the work."
    },
    {
        title: "Ethical Tech Work That Supports the Collective",
        body: "We also take on paid projects for small businesses, cooperatives, and organizations that share our values. When you hire Techletariats, you're not just funding a service — you're supporting a collective that reinvests its resources into community projects and mutual aid work. Our approach is transparent, collaborative, and grounded in ethics over profit. Every project we take on helps sustain free technical support for people-powered movements, building a cycle of shared benefit and collective growth."
    }
];

export default function HomePage() {
    return (
        <div className="mx-auto flex max-w-5xl flex-col gap-16 px-4 py-16">
            <section
                aria-labelledby="intro"
                className="flex max-w-3xl flex-col gap-5"
            >
                <h1
                    id="intro"
                    className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
                >
                    From Code To Community
                </h1>
                <p className="text-lg leading-relaxed text-muted-foreground">
                    Techletariats is a collective of technologists, creators,
                    and community members using our skills for the common good.
                    We teach practical technical skills, provide free digital
                    support to mutual aid organizations, and take on paid
                    projects that help sustain our mission. Whether you&apos;re
                    learning, contributing, or collaborating, Techletariats is a
                    space where technology and mutual aid work hand in hand to
                    build collective power and shared understanding.
                </p>
                <div className="flex flex-wrap gap-3">
                    <Button asChild size="lg" className="min-h-10 px-4">
                        <a href={DISCORD_URL} target="_blank" rel="noreferrer">
                            Join the Discord
                            <span className="sr-only">
                                {" "}
                                (opens in a new tab)
                            </span>
                        </a>
                    </Button>
                    <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="min-h-10 px-4"
                    >
                        <Link href="/projects">See our projects</Link>
                    </Button>
                </div>
            </section>

            <section
                aria-labelledby="mission"
                className="flex max-w-3xl flex-col gap-3"
            >
                <h2
                    id="mission"
                    className="font-heading text-2xl font-semibold tracking-tight"
                >
                    Building Collective Power Through Technology
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                    Technology has the power to connect people, share knowledge,
                    and strengthen communities — but too often, it&apos;s used
                    to divide or exploit. Techletariats was founded to change
                    that. We believe technical skills should serve the people,
                    not profit. Our mission is to make technology accessible,
                    collaborative, and rooted in mutual aid. By teaching,
                    creating, and organizing together, we build tools that
                    uplift our communities and empower individuals to take part
                    in shaping a more equitable future.
                </p>
            </section>

            <section
                aria-labelledby="what-we-do"
                className="flex flex-col gap-5"
            >
                <h2
                    id="what-we-do"
                    className="font-heading text-2xl font-semibold tracking-tight"
                >
                    What We Do
                </h2>
                <ul className="grid gap-4 md:grid-cols-3">
                    {WHAT_WE_DO.map((item) => (
                        <li key={item.title}>
                            <Card className="h-full gap-3 px-5 py-5">
                                <h3 className="font-heading text-lg font-semibold">
                                    {item.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {item.body}
                                </p>
                            </Card>
                        </li>
                    ))}
                </ul>
            </section>

            <section
                aria-labelledby="get-involved"
                className="flex flex-col items-start gap-3 rounded-xl border p-6 sm:p-8"
            >
                <h2
                    id="get-involved"
                    className="font-heading text-2xl font-semibold tracking-tight"
                >
                    Get Involved
                </h2>
                <p className="max-w-2xl text-muted-foreground">
                    Learning, contributing, or looking for help with your
                    organization? Come say hi in the Discord.
                </p>
                <Button asChild size="lg" className="min-h-10 px-4">
                    <a href={DISCORD_URL} target="_blank" rel="noreferrer">
                        Join the Discord
                        <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                </Button>
            </section>
        </div>
    );
}
