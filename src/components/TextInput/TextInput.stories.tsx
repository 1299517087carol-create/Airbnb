import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { TextInput } from "./TextInput";

const meta = {
  title: "Components/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    placeholder: "Placeholder text",
    invalid: false,
  },
  argTypes: {
    invalid: { control: "boolean" },
    label: { control: "text" },
    helperText: { control: "text" },
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textinput")).toBeInTheDocument();
  },
};

export const WithLabel: Story = {
  args: { label: "Label" },
};

export const WithHelperText: Story = {
  args: { label: "Label", helperText: "Optional helper text" },
};

export const Invalid: Story = {
  args: { label: "Email", helperText: "Please enter a valid email", invalid: true },
};

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 1V2M11 1V2M2 6H14M3 3H13C13.5523 3 14 3.44772 14 4V13C14 13.5523 13.5523 14 13 14H3C2.44772 14 2 13.5523 2 13V4C2 3.44772 2.44772 3 3 3Z" stroke="#222222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const WithIcon: Story = {
  args: { label: "Date", icon: <CalendarIcon />, placeholder: "Select date" },
};

export const InvalidWithIcon: Story = {
  args: { label: "Date", icon: <CalendarIcon />, helperText: "Please select a valid date", invalid: true },
};
