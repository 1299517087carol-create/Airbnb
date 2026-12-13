import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Toggle } from "./Toggle";

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { label: "Translation", onClick: fn() },
  argTypes: {
    checked: { control: "boolean" },
    label: { control: "text" },
    subtext: { control: "text" },
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-toggle"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Checked: Story = { args: { defaultChecked: true } };

export const WithSubtext: Story = {
  args: {
    label: "Translation",
    subtext: "Automatically translate descriptions and reviews to English",
  },
};

export const CheckedWithSubtext: Story = {
  args: {
    label: "Translation",
    subtext: "Automatically translate descriptions and reviews to English",
    defaultChecked: true,
  },
};
