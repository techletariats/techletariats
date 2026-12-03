import Link from "next/link";

export default function NotFound() {
    return (
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-24">
            <h1 className="font-heading text-3xl font-semibold tracking-tight">
                Page not found
            </h1>
            <p className="text-muted-foreground">
                This page doesn&apos;t exist, or it has moved.
            </p>
            <p>
                <Link href="/" className="underline underline-offset-4">
                    Go to the home page
                </Link>
            </p>
        </div>
    );
}
