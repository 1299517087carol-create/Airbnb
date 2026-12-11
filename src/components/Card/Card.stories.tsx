import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Card } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "sleep", "reservation", "confirmation", "discount", "map"],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "default",
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    rating: 4.91,
    reviews: 120,
    onFavoriteClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();

    const heartButton = canvas.getByTestId("ds-card-heart");
    await userEvent.click(heartButton);
    await expect(args.onFavoriteClick).toHaveBeenCalledTimes(1);
  },
};

export const Sleep: Story = {
  args: {
    variant: "sleep",
    bedroomTitle: "Bedroom 1",
    bedDescription: "1 queen bed",
    bedType: "queen",
    onFavoriteClick: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
  },
};

export const Reservation: Story = {
  args: {
    variant: "reservation",
    originalPrice: "$500",
    discountedPrice: "$440",
    rating: 4.99,
    reviews: 337,
    checkInDate: "2/6/2023",
    checkOutDate: "2/11/2023",
    guests: "1 guest",
    priceBreakdown: [
      { label: "500 x 5 nights", value: "$2,500" },
      { label: "Long stay discount", value: "-$300", isDiscount: true },
      { label: "Cleaning fee", value: "$200" },
      { label: "Service fee", value: "$0" },
    ],
    totalLabel: "Total before taxes",
    totalValue: "$2,400",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
  },
};

export const Confirmation: Story = {
  args: {
    variant: "confirmation",
    propertyType: "Entire cabin",
    propertyTitle: "Glacier Pines Cabin (New Hot Tub Installed!)",
    rating: 4.66,
    reviews: 110,
    superhost: true,
    bookingProtection: "Your booking is protected by",
    priceDetailsTitle: "Price details",
    priceBreakdown: [
      { label: "500 x 5 nights", value: "$2,500" },
      { label: "Long stay discount", value: "$2,500" },
      { label: "Cleaning fee", value: "$200" },
      { label: "Service fee", value: "$0" },
    ],
    totalLabel: "Total",
    totalCurrency: "USD",
    totalValue: "$2,400",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
  },
};

export const Discount: Story = {
  args: {
    variant: "discount",
    title: "Discount Card",
    price: "$120",
    originalPrice: "$289",
    rating: 4.75,
    reviews: 484,
    onFavoriteClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();

    const heartButton = canvas.getByTestId("ds-card-heart");
    await userEvent.click(heartButton);
    await expect(args.onFavoriteClick).toHaveBeenCalledTimes(1);
  },
};

export const Map: Story = {
  args: {
    variant: "map",
    title: "Map Card",
    dates: "Apr 17-22",
    price: "$200",
    rating: 4.80,
    onFavoriteClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();

    const heartButton = canvas.getByTestId("ds-card-heart");
    await userEvent.click(heartButton);
    await expect(args.onFavoriteClick).toHaveBeenCalledTimes(1);
  },
};

export const StayDetails: Story = {
  args: {
    variant: "default",
    title: "Gangneung, Korea",
    subtitle: "Nov 28–30",
    dates: "Nov 28–30",
    price: "$89",
    rating: 4.91,
    onFavoriteClick: fn(),
  },
  parameters: {
    layout: "padded",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();

    const heartButton = canvas.getByTestId("ds-card-heart");
    await userEvent.click(heartButton);
    await expect(args.onFavoriteClick).toHaveBeenCalledTimes(1);
  },
};
