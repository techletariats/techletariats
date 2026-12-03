import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { SiteFooter } from "./site-footer";

const meta = {
    title: "Components/Organisms/SiteFooter",
    component: SiteFooter,
    parameters: { layout: "fullscreen" }
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithCommit: Story = {
    args: {
        build: {
            commit: "565ccb4",
            commitUrl:
                "https://github.com/techletariats/techletariats/commit/565ccb4"
        }
    }
};
export const LocalDev: Story = {
    args: { build: { commit: null, commitUrl: null } }
};
export const NoBuild: Story = { args: {} };
