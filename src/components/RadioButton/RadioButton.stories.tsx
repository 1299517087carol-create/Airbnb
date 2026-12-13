import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { RadioButton } from "./RadioButton";

const meta = {
  title: "Components/RadioButton",
  component: RadioButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { label: "Select an option", items: [{"value":"option1","label":"Option 1"},{"value":"option2","label":"Option 2"},{"value":"option3","label":"Option 3"}], defaultSelected: "option1" },
  argTypes: {
    label: { control: "text" },
  },
} satisfies Meta<typeof RadioButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
  },
};

export const WithoutSubtext: Story = {
  args: {
    label: "Select check-in method",
    items: [
      { value: "keypad", label: "Keypad" },
      { value: "smart-lock", label: "Smart Lock" },
      { value: "lockbox", label: "Lockbox" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
  },
};

export const WithSubtext: Story = {
  args: {
    label: "Select check-in method",
    items: [
      { value: "keypad", label: "Keypad", subText: "Guests can open the door with a code" },
      { value: "smart-lock", label: "Smart Lock", subText: "Guests can use the Airbnb app" },
      { value: "lockbox", label: "Lockbox", subText: "Guests can open the door with a key" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
  },
};

export const SingleWithoutSubtext: Story = {
  args: {
    label: "Keypad",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
  },
};

export const SingleWithSubtext: Story = {
  args: {
    label: "Keypad",
    subText: "Guests can open the door with a code",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
  },
};
