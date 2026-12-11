import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { NavigationBar } from "./NavigationBar";
import airbnbLogo from "../../../my-assets/images/airbnb-logo.svg?url";

const meta = {
  title: "Components/NavigationBar",
  component: NavigationBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["main", "stays", "expanded-stays"],
    },
  },
} satisfies Meta<typeof NavigationBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    variant: "main",
    logo: <img src={airbnbLogo} alt="Airbnb" width={102} height={32} />,
    onSearch: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const navBar = canvas.getByTestId("ds-navigation-bar");
    await expect(navBar).toBeInTheDocument();
    
    // Test search button click
    const searchBtn = canvas.getByLabelText("Search");
    await userEvent.click(searchBtn);
    await expect(args.onSearch).toHaveBeenCalled();
  },
};

export const Stays: Story = {
  args: {
    variant: "stays",
    onSearch: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const navBar = canvas.getByTestId("ds-navigation-bar");
    await expect(navBar).toBeInTheDocument();
    
    // Test search button click
    const searchBtn = canvas.getByLabelText("Search");
    await userEvent.click(searchBtn);
    await expect(args.onSearch).toHaveBeenCalled();
  },
};

export const ExpandedStays: Story = {
  args: {
    variant: "expanded-stays",
    onSearch: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const navBar = canvas.getByTestId("ds-navigation-bar");
    await expect(navBar).toBeInTheDocument();
    
    // Test search button click
    const searchBtn = canvas.getByLabelText("Search");
    await userEvent.click(searchBtn);
    await expect(args.onSearch).toHaveBeenCalled();
  },
};
