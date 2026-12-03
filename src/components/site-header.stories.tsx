import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { SiteHeader } from "./site-header";

const meta = {
    title: "Components/Organisms/SiteHeader",
    component: SiteHeader,
    parameters: { layout: "fullscreen" }
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Phone: Story = { globals: { viewport: { value: "mobile1" } } };
