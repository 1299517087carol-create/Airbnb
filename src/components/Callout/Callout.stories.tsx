import type { Meta, StoryObj } from "@storybook/react";
import { Callout } from "./Callout";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["highlight", "cancelation"],
    },
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Highlight: Story = {
  args: {
    variant: "highlight",
    title: "This is a rare find. ",
    description: "Hope's place on Airbnb is usually fully booked.",
  },
};

export const Cancelation: Story = {
  args: {
    variant: "cancelation",
    reservationTitle: "Your reservation",
    status: "CANCELED",
    propertyName: "tiny house, tiny farm",
    reservationCode: "Reservation code: XMPQKAPZ6D",
  },
};

export const CancelationWithImage: Story = {
  args: {
    variant: "cancelation",
    reservationTitle: "Your reservation",
    status: "CANCELED",
    propertyName: "Luxury cabin in the woods",
    reservationCode: "Reservation code: ABC123XYZ",
    imageUrl: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=400&h=300&fit=crop",
  },
};
