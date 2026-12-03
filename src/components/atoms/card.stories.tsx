import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "./card";

const meta = {
    title: "Components/Atoms/Card",
    component: Card
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Card className="max-w-sm">
            <CardHeader>
                <CardTitle>Free Technical Support</CardTitle>
                <CardDescription>
                    For people-powered organizations
                </CardDescription>
            </CardHeader>
            <CardContent>
                Web development, design, video, and other technical needs.
            </CardContent>
        </Card>
    )
};
