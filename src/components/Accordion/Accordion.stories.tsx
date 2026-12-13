import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Accordion } from "./Accordion";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    items: [
      { id: "1", title: "What is AirCover?", content: "AirCover is comprehensive protection included for free with every booking. It includes protection from Host cancellations, listing inaccuracies, and other issues like trouble checking in, as well as a 24-hour safety line." },
      { id: "2", title: "How do I book?", content: "Search for your destination, select dates, and click 'Book' to reserve your stay." },
      { id: "3", title: "Cancellation policy", content: "Cancellation policies vary by listing. Check the specific policy on each listing page." },
    ],
    disabled: false,
  },
  argTypes: {
    disabled: { control: "boolean" },
    single: { control: "boolean" },
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-accordion")).toBeInTheDocument();
    const triggers = canvas.getAllByRole("button");
    const trigger = triggers[0];
    if (trigger) {
      await userEvent.click(trigger);
      await expect(trigger).toHaveAttribute("aria-expanded", "true");
    }
  },
};

export const SingleMode: Story = {
  args: { single: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const triggers = canvas.getAllByRole("button");
    const trigger0 = triggers[0];
    const trigger1 = triggers[1];
    if (trigger0 && trigger1) {
      await userEvent.click(trigger0);
      await expect(trigger0).toHaveAttribute("aria-expanded", "true");
      await userEvent.click(trigger1);
      await expect(trigger0).toHaveAttribute("aria-expanded", "false");
      await expect(trigger1).toHaveAttribute("aria-expanded", "true");
    }
  },
};

export const WithOpenItem: Story = {
  args: { defaultOpen: ["1"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const triggers = canvas.getAllByRole("button");
    const trigger = triggers[0];
    if (trigger) {
      await expect(trigger).toHaveAttribute("aria-expanded", "true");
    }
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const triggers = canvas.getAllByRole("button");
    const trigger = triggers[0];
    if (trigger) {
      await expect(trigger).toBeDisabled();
    }
  },
};

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const triggers = canvas.getAllByRole("button");
    const trigger = triggers[0];
    if (trigger) {
      await userEvent.tab();
      await expect(trigger).toHaveFocus();
    }
  },
};
