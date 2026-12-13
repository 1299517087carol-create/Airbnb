import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Link } from "./Link";

const meta = {
  title: "Components/Link",
  component: Link,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { href: "#", children: "Learn more", type: "subtle", size: "medium" },
  argTypes: {
    type: { control: "inline-radio", options: ["subtle", "legal"] },
    size: { control: "inline-radio", options: ["medium", "small"] },
    hasIcon: { control: "boolean" },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

/* Subtle Link — Figma 238:2310, 238:2325 */
export const SubtleMedium: Story = {
  args: { type: "subtle", size: "medium", children: "Show more" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-link")).toBeInTheDocument();
  },
};

export const SubtleSmall: Story = {
  args: { type: "subtle", size: "small", children: "Show" },
};

export const SubtleWithIcon: Story = {
  args: { type: "subtle", size: "medium", hasIcon: true, children: "Learn more" },
};

/* Legal Link — Figma 238:2329 */
export const Legal: Story = {
  args: { type: "legal", size: "small", children: "Cleaning fee" },
};

export const LegalWithIcon: Story = {
  args: { type: "legal", size: "small", hasIcon: true, children: "Terms of service" },
};

/* Focus state */
export const Focus: Story = {
  args: { type: "subtle", size: "medium", children: "Focus me" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await userEvent.tab();
    await expect(link).toHaveFocus();
  },
};
