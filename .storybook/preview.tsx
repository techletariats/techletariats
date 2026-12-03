import type { Decorator, Preview } from "@storybook/nextjs-vite";
import { Geist, Geist_Mono } from "next/font/google";
import { type ReactNode, useEffect } from "react";

import "../src/app/globals.css";

// Same fonts as src/app/layout.tsx, which Storybook doesn't render.
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin", "latin-ext"]
});
const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"]
});

function StoryFrame({
    theme,
    fullscreen,
    children
}: {
    theme: string;
    fullscreen: boolean;
    children: ReactNode;
}) {
    useEffect(() => {
        // On <html>, like the app, so portaled content gets the font and theme too.
        const html = document.documentElement;
        html.classList.add(
            geistSans.variable,
            geistMono.variable,
            "antialiased"
        );
        html.classList.toggle("dark", theme === "dark");
    }, [theme]);
    return (
        <div
            className={`min-h-screen bg-background text-foreground ${fullscreen ? "" : "p-4"}`}
        >
            {children}
        </div>
    );
}

const withFrame: Decorator = (Story, context) => (
    <StoryFrame
        theme={context.globals.theme ?? "dark"}
        fullscreen={context.parameters.layout === "fullscreen"}
    >
        <Story />
    </StoryFrame>
);

const preview: Preview = {
    decorators: [withFrame],
    globalTypes: {
        theme: {
            description: "Light or dark theme",
            toolbar: {
                title: "Theme",
                icon: "contrast",
                items: [
                    { value: "light", title: "Light" },
                    { value: "dark", title: "Dark" }
                ],
                dynamicTitle: true
            }
        }
    },
    initialGlobals: { theme: "dark" },
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i
            }
        },
        a11y: {
            // 'todo' - show a11y violations in the test UI only
            // 'error' - fail CI on a11y violations
            // 'off' - skip a11y checks entirely
            test: "todo"
        }
    }
};

export default preview;
