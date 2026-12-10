import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Reviews } from "./Reviews";

const meta = {
  title: "Components/Reviews",
  component: Reviews,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Reviews>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Review: Story = {
  args: {
    variant: "review",
    avatar: "https://i.pravatar.cc/40?img=1",
    name: "Hanna",
    date: "January 2023",
    comment:
      "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee.",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-reviews")).toBeInTheDocument();
  },
};

export const ReviewScale: Story = {
  args: {
    variant: "scale",
    ratings: [
      { category: "Cleanliness", score: 4.8 },
      { category: "Accuracy", score: 4.8 },
      { category: "Communication", score: 4.8 },
      { category: "Location", score: 4.8 },
      { category: "Check-in", score: 4.8 },
      { category: "Value", score: 4.8 },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-reviews")).toBeInTheDocument();
  },
};

export const ReviewWithoutAvatar: Story = {
  args: {
    variant: "review",
    name: "John",
    date: "March 2023",
    comment: "Great place to stay! Highly recommended.",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-reviews")).toBeInTheDocument();
  },
};

export const ReviewScaleMixedScores: Story = {
  args: {
    variant: "scale",
    ratings: [
      { category: "Cleanliness", score: 5.0 },
      { category: "Accuracy", score: 4.5 },
      { category: "Communication", score: 4.0 },
      { category: "Location", score: 3.5 },
      { category: "Check-in", score: 4.8 },
      { category: "Value", score: 2.5 },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-reviews")).toBeInTheDocument();
  },
};
