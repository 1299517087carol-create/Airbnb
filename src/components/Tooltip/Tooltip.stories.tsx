import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Tooltip } from "./Tooltip";

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    label: "Get to know Jane better through reviews. Reviews can only be left by past guests or hosts.",
    align: "top",
    color: "white",
  },
  argTypes: {
    align: { control: "select", options: ["top", "bottom", "left", "right"] },
    color: { control: "select", options: ["white", "black"] },
    title: { control: "text" },
    dismissible: { control: "boolean" },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ padding: "200px" }}>
      <Tooltip {...args}>
        <span>Hover me</span>
      </Tooltip>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const anchor = canvas.getByText("Hover me");
    await userEvent.hover(anchor);
    await expect(canvas.getByRole("tooltip")).toBeVisible();
  },
};

export const White: Story = {
  args: { color: "white" },
  render: (args) => (
    <div style={{ padding: "200px" }}>
      <Tooltip {...args}>
        <span>Hover me</span>
      </Tooltip>
    </div>
  ),
};

export const Black: Story = {
  args: { color: "black" },
  render: (args) => (
    <div style={{ padding: "200px" }}>
      <Tooltip {...args}>
        <span>Hover me</span>
      </Tooltip>
    </div>
  ),
};

export const WithTitle: Story = {
  args: { title: "Reviews", color: "white" },
  render: (args) => (
    <div style={{ padding: "200px" }}>
      <Tooltip {...args}>
        <span>Hover me</span>
      </Tooltip>
    </div>
  ),
};

export const Dismissible: Story = {
  args: { dismissible: true, onClose: fn() },
  render: (args) => (
    <div style={{ padding: "200px" }}>
      <Tooltip {...args}>
        <span>Hover me</span>
      </Tooltip>
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const anchor = canvas.getByText("Hover me");
    await userEvent.hover(anchor);
    const tooltip = canvas.getByRole("tooltip");
    await expect(tooltip).toBeVisible();
    const closeButton = canvas.getByLabelText("Close");
    await userEvent.click(closeButton);
    await expect(args.onClose).toHaveBeenCalledTimes(1);
  },
};

export const Bottom: Story = {
  args: { align: "bottom" },
  render: (args) => (
    <div style={{ padding: "200px" }}>
      <Tooltip {...args}>
        <span>Hover me</span>
      </Tooltip>
    </div>
  ),
};

export const Left: Story = {
  args: { align: "left" },
  render: (args) => (
    <div style={{ padding: "200px" }}>
      <Tooltip {...args}>
        <span>Hover me</span>
      </Tooltip>
    </div>
  ),
};

export const Right: Story = {
  args: { align: "right" },
  render: (args) => (
    <div style={{ padding: "200px" }}>
      <Tooltip {...args}>
        <span>Hover me</span>
      </Tooltip>
    </div>
  ),
};
