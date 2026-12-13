import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Chip } from "./Chip";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    children: "1",
    selected: false,
    size: "default",
    onClick: fn(),
  },
  argTypes: {
    selected: { control: "boolean" },
    size: { control: "inline-radio", options: ["default", "map"] },
    viewed: { control: "boolean" },
    favorited: { control: "boolean" },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

/* Regular Chips — Figma 234:2568 */
export const Default: Story = {
  args: {
    children: "1",
    selected: false,
    size: "default",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await userEvent.click(chip);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Selected: Story = {
  args: {
    children: "1",
    selected: true,
    size: "default",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(chip);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const WithText: Story = {
  args: {
    children: "Filter",
    selected: false,
    size: "default",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await userEvent.click(chip);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const MultipleChips: Story = {
  args: {
    children: "1",
    size: "default",
  },
  render: (args) => (
    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
      <Chip {...args}>1</Chip>
      <Chip {...args} selected>2</Chip>
      <Chip {...args}>3</Chip>
      <Chip {...args}>Filter</Chip>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chips = canvas.getAllByTestId("ds-chip");
    await expect(chips).toHaveLength(4);
  },
};

export const Focus: Story = {
  args: {
    children: "1",
    selected: false,
    size: "default",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await userEvent.tab();
    await expect(chip).toHaveFocus();
  },
};

/* Map Chips — Figma 234:2560 */
export const MapDefault: Story = {
  args: {
    children: "$99",
    selected: false,
    size: "map",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
  },
};

export const MapViewed: Story = {
  args: {
    children: "$99",
    selected: false,
    size: "map",
    viewed: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
  },
};

export const MapFavorited: Story = {
  args: {
    children: "$99",
    selected: false,
    size: "map",
    favorited: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
  },
};

export const MultipleMapChips: Story = {
  args: {
    children: "$99",
    size: "map",
  },
  render: (args) => (
    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
      <Chip {...args}>$99</Chip>
      <Chip {...args} viewed>$150</Chip>
      <Chip {...args} favorited>$200</Chip>
      <Chip {...args}>$75</Chip>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chips = canvas.getAllByTestId("ds-chip");
    await expect(chips).toHaveLength(4);
  },
};

/* All variants matrix */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <p style={{ fontSize: 12, marginBottom: 8 }}>Regular Chips (default)</p>
        <div style={{ display: "flex", gap: 8 }}>
          <Chip size="default">1</Chip>
          <Chip size="default" selected>2</Chip>
          <Chip size="default">Filter</Chip>
        </div>
      </div>
      <div>
        <p style={{ fontSize: 12, marginBottom: 8 }}>Map Chips — Default</p>
        <div style={{ display: "flex", gap: 8 }}>
          <Chip size="map">$99</Chip>
          <Chip size="map">$150</Chip>
        </div>
      </div>
      <div>
        <p style={{ fontSize: 12, marginBottom: 8 }}>Map Chips — Viewed</p>
        <div style={{ display: "flex", gap: 8 }}>
          <Chip size="map" viewed>$99</Chip>
          <Chip size="map" viewed>$150</Chip>
        </div>
      </div>
      <div>
        <p style={{ fontSize: 12, marginBottom: 8 }}>Map Chips — Favorited</p>
        <div style={{ display: "flex", gap: 8 }}>
          <Chip size="map" favorited>$99</Chip>
          <Chip size="map" favorited>$150</Chip>
        </div>
      </div>
    </div>
  ),
};
