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

/* Status=Default, Label=off, Helper Text=off, Icon=off */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textinput")).toBeInTheDocument();
  },
};

/* Status=Default, Label=on, Helper Text=off, Icon=off */
export const WithLabel: Story = {
  args: { label: "Label" },
};

/* Status=Default, Label=on, Helper Text=on, Icon=off */
export const WithLabelAndHelperText: Story = {
  args: { label: "Label", helperText: "Optional helper text" },
};

/* Status=Default, Label=off, Helper Text=on, Icon=off */
export const WithHelperTextOnly: Story = {
  args: { helperText: "Optional helper text" },
};

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 1V2M11 1V2M2 6H14M3 3H13C13.5523 3 14 3.44772 14 4V13C14 13.5523 13.5523 14 13 14H3C2.44772 14 2 13.5523 2 13V4C2 3.44772 2.44772 3 3 3Z" stroke="#222222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* Status=Default, Label=on, Helper Text=off, Icon=on */
export const WithIcon: Story = {
  args: { label: "Date", icon: <CalendarIcon />, placeholder: "Select date" },
};

/* Status=Default, Label=on, Helper Text=on, Icon=on */
export const WithLabelHelperTextAndIcon: Story = {
  args: { label: "Date", icon: <CalendarIcon />, helperText: "Select your check-in date", placeholder: "Select date" },
};

/* Status=Default, Label=off, Helper Text=on, Icon=on */
export const WithHelperTextAndIcon: Story = {
  args: { icon: <CalendarIcon />, helperText: "Select your check-in date", placeholder: "Select date" },
};

/* Status=Default, Label=off, Helper Text=off, Icon=on */
export const WithIconOnly: Story = {
  args: { icon: <CalendarIcon />, placeholder: "Select date" },
};

/* Status=Error, Label=on, Helper Text=on, Icon=off */
export const Error: Story = {
  args: { label: "Email", helperText: "Please enter a valid email", invalid: true },
};

/* Status=Error, Label=on, Helper Text=on, Icon=on */
export const ErrorWithIcon: Story = {
  args: { label: "Date", icon: <CalendarIcon />, helperText: "Please select a valid date", invalid: true, placeholder: "Select date" },
};

/* Status=Error, Label=on, Helper Text=on, Icon=off (no label) */
export const ErrorWithHelperTextOnly: Story = {
  args: { helperText: "Please enter a valid email", invalid: true },
};

/* All variants matrix */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, maxWidth: 1200 }}>
      {/* Label=off, Helper=off */}
      <div>
        <p style={{ fontSize: 12, marginBottom: 8 }}>Label=off, Helper=off, Icon=off</p>
        <TextInput placeholder="Placeholder" />
      </div>
      <div>
        <p style={{ fontSize: 12, marginBottom: 8 }}>Label=off, Helper=off, Icon=on</p>
        <TextInput icon={<CalendarIcon />} placeholder="Select date" />
      </div>
      <div>
        <p style={{ fontSize: 12, marginBottom: 8 }}>Label=on, Helper=off, Icon=off</p>
        <TextInput label="Label" placeholder="Placeholder" />
      </div>
      {/* Label=on, Helper=off */}
      <div>
        <p style={{ fontSize: 12, marginBottom: 8 }}>Label=on, Helper=off, Icon=on</p>
        <TextInput label="Date" icon={<CalendarIcon />} placeholder="Select date" />
      </div>
      <div>
        <p style={{ fontSize: 12, marginBottom: 8 }}>Label=off, Helper=on, Icon=off</p>
        <TextInput helperText="Helper text" placeholder="Placeholder" />
      </div>
      <div>
        <p style={{ fontSize: 12, marginBottom: 8 }}>Label=off, Helper=on, Icon=on</p>
        <TextInput icon={<CalendarIcon />} helperText="Helper text" placeholder="Select date" />
      </div>
      {/* Label=on, Helper=on */}
      <div>
        <p style={{ fontSize: 12, marginBottom: 8 }}>Label=on, Helper=on, Icon=off</p>
        <TextInput label="Label" helperText="Helper text" placeholder="Placeholder" />
      </div>
      <div>
        <p style={{ fontSize: 12, marginBottom: 8 }}>Label=on, Helper=on, Icon=on</p>
        <TextInput label="Date" icon={<CalendarIcon />} helperText="Helper text" placeholder="Select date" />
      </div>
      {/* Error states */}
      <div>
        <p style={{ fontSize: 12, marginBottom: 8, color: "#C13515" }}>Error, Label=on, Helper=on</p>
        <TextInput label="Email" helperText="Invalid email" invalid />
      </div>
      <div>
        <p style={{ fontSize: 12, marginBottom: 8, color: "#C13515" }}>Error, Label=on, Helper=on, Icon=on</p>
        <TextInput label="Date" icon={<CalendarIcon />} helperText="Invalid date" invalid placeholder="Select date" />
      </div>
    </div>
  ),
};
