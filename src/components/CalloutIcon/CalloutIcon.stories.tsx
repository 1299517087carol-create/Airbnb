import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { CalloutIcon } from "./CalloutIcon";

const meta = {
  title: "Components/CalloutIcon",
  component: CalloutIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["diamond", "tags", "clock"],
    },
  },
} satisfies Meta<typeof CalloutIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Diamond: Story = {
  args: {
    variant: "diamond",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout-icon")).toBeInTheDocument();
  },
};

export const Tags: Story = {
  args: {
    variant: "tags",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout-icon")).toBeInTheDocument();
  },
};

export const Clock: Story = {
  args: {
    variant: "clock",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout-icon")).toBeInTheDocument();
  },
};

export const AllVariants: Story = {
  args: {
    variant: "diamond",
  },
  render: (args) => (
    <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
      <CalloutIcon variant="diamond" />
      <CalloutIcon variant="tags" />
      <CalloutIcon variant="clock" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const icons = canvas.getAllByTestId("ds-callout-icon");
    await expect(icons).toHaveLength(3);
  },
};
