import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Dropdown } from "./Dropdown";

const meta = {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { story: { inline: false, iframeHeight: 400 } },
  },
  args: {
    items: [
      { value: "figma", label: "Figma" },
      { value: "tokens", label: "Design tokens" },
      { value: "storybook", label: "Storybook" },
      { value: "codeconnect", label: "Code Connect" },
    ],
    disabled: false,
    loading: false,
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["select", "menu"] },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    label: { control: "text" },
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

/* Select variant — Figma 233:1865 (Drop Down) */
export const Default: Story = {
  args: { variant: "select" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dropdown")).toBeInTheDocument();
  },
};

/* CC icon for dropdown items — Figma 233:1943 */
const CCIcon = () => (
  <svg width="42" height="31" viewBox="0 0 42 31" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="40" height="29" rx="2" stroke="#B0B0B0" strokeWidth="2"/>
    <line x1="2" y1="7" x2="40" y2="7" stroke="#B0B0B0" strokeWidth="2"/>
    <circle cx="32" cy="25" r="1" fill="#B0B0B0"/>
    <circle cx="36" cy="25" r="1" fill="#B0B0B0"/>
  </svg>
);

const itemsWithIcons = [
  { value: "visa", label: "Visa ending in 4242", icon: <CCIcon /> },
  { value: "mastercard", label: "Mastercard ending in 8888", icon: <CCIcon /> },
  { value: "amex", label: "Amex ending in 0001", icon: <CCIcon /> },
];

/* Select variant with icons — Figma 233:1943 (Menu / Open) */
export const WithIcons: Story = {
  args: { variant: "select", items: itemsWithIcons, value: "visa" },
};

/* Label=On — Figma 233:1857 */
export const WithLabel: Story = {
  args: { variant: "select", label: "Select an option" },
};

/* Icon=On — Figma 233:1858 */
export const WithIcon: Story = {
  args: { variant: "select", icon: <CCIcon />, placeholder: "Placeholder text" },
};

/* Loading — Figma 233:1853 */
export const Loading: Story = {
  args: { variant: "select", loading: true },
};

/* Disabled */
export const Disabled: Story = {
  args: { variant: "select", disabled: true, label: "Disabled" },
};

/* Focus states — Figma 233:1854, 233:1855, 233:1864 */
export const FocusNoLabel: Story = {
  args: { variant: "select", placeholder: "Click or Tab to focus" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
  },
};

export const FocusWithLabel: Story = {
  args: { variant: "select", label: "Label", placeholder: "Click or Tab to focus" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
  },
};

export const FocusWithIcon: Story = {
  args: { variant: "select", icon: <CCIcon />, placeholder: "Click or Tab to focus" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
  },
};

/* Menu variant — Figma 237:2184 (Drop down / Open - navigation/profile menu) */
const menuItems = [
  { value: "signup", label: "Sign up", bold: true },
  { value: "login", label: "Log in" },
  { value: "divider", label: "", disabled: true },
  { value: "host-home", label: "Host your home" },
  { value: "host-experience", label: "Host an experience" },
  { value: "help", label: "Help" },
];

export const Menu: Story = {
  args: {
    variant: "menu",
    items: menuItems,
  },
  render: (args) => (
    <Dropdown {...args}>
      <button
        type="button"
        onClick={() => {
          const dropdown = document.querySelector('[data-testid="ds-dropdown"]');
          const list = dropdown?.querySelector('[role="menu"]') as HTMLElement | null;
          if (list) {
            list.hidden = !list.hidden;
          }
        }}
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "1px solid #DDDDDD",
          background: "white",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        aria-label="Menu"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M2 4h12M2 8h12M2 12h12" stroke="#222222" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </Dropdown>
  ),
};
