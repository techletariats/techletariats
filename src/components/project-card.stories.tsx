import { PROJECTS } from "@/lib/projects";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ProjectCard } from "./project-card";

const meta = {
    title: "Components/Molecules/ProjectCard",
    component: ProjectCard,
    decorators: [
        (Story) => (
            <div className="max-w-md">
                <Story />
            </div>
        )
    ]
} satisfies Meta<typeof ProjectCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Live: Story = { args: { project: PROJECTS[0] } };
export const InProgress: Story = { args: { project: PROJECTS[1] } };
export const LongDescription: Story = {
    args: {
        project: {
            ...PROJECTS[0],
            description: `${PROJECTS[0].description} ${PROJECTS[0].description}`
        }
    }
};
