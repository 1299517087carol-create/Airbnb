import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { PropertyType } from "./PropertyType";

const meta = {
  title: "Components/PropertyType",
  component: PropertyType,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { type: "house" },
  argTypes: {
    type: { control: "select", options: ["house", "apartment", "guesthouse", "hotel"] },
  },
} satisfies Meta<typeof PropertyType>;

export default meta;
type Story = StoryObj<typeof meta>;

export const House: Story = {
  args: { type: "house" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-property-type")).toBeInTheDocument();
  },
};

export const Apartment: Story = {
  args: { type: "apartment" },
};

export const Guesthouse: Story = {
  args: { type: "guesthouse" },
};

export const Hotel: Story = {
  args: { type: "hotel" },
};

export const AllTypes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      <PropertyType type="house" />
      <PropertyType type="apartment" />
      <PropertyType type="guesthouse" />
      <PropertyType type="hotel" />
    </div>
  ),
};
