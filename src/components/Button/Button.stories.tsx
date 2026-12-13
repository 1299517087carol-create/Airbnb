import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { variant: "primary", size: "fullWidth", loading: false, children: "Button", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "tertiary"] },
    size: { control: "inline-radio", options: ["fullWidth", "small"] },
    loading: { control: "boolean" },
    hasIcon: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/* Primary Buttons — Figma 238:2153 */
export const Primary: Story = {
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const PrimarySmall: Story = {
  args: { variant: "primary", size: "small" },
};

/* Secondary Buttons — Figma 238:2188 */
export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const SecondarySmall: Story = {
  args: { variant: "secondary", size: "small" },
};

export const SecondaryWithIcon: Story = {
  args: { variant: "secondary", hasIcon: true },
};

/* Tertiary Buttons — Figma 238:2256 */
export const Tertiary: Story = {
  args: { variant: "tertiary" },
};

export const TertiarySmall: Story = {
  args: { variant: "tertiary", size: "small" },
};

/* States */
export const Loading: Story = {
  args: { loading: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("aria-busy", "true");
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toBeDisabled();
  },
};

export const Focus: Story = {
  args: { variant: "primary" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await userEvent.tab();
    await expect(button).toHaveFocus();
  },
};
