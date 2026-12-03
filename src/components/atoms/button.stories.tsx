import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "./button";

const meta = {
    title: "Components/Atoms/Button",
    component: Button,
    args: { children: "Join the Discord" }
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Outline: Story = {
    args: { variant: "outline", children: "See our projects" }
};
export const Large: Story = { args: { size: "lg" } };
export const LongText: Story = {
    args: {
        children:
            "A much longer label that has to wrap onto a second line on a phone"
    },
    decorators: [
        (Story) => (
            <div className="max-w-48">
                <Story />
            </div>
        )
    ]
};
