import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { UnderlineTabs } from "./UnderlineTabs";

const meta = {
  title: "Components/UnderlineTabs",
  component: UnderlineTabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    showLine: { control: "boolean" },
  },
} satisfies Meta<typeof UnderlineTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithLine: Story = {
  args: {
    showLine: true,
    items: [
      {
        id: "dome",
        label: "Dome",
        content: <div>Dome content</div>,
      },
      {
        id: "stays",
        label: "Stays",
        content: <div>Stays content</div>,
      },
      {
        id: "experiences",
        label: "Experiences",
        content: <div>Experiences content</div>,
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-underline-tabs")).toBeInTheDocument();
  },
};

export const WithoutLine: Story = {
  args: {
    showLine: false,
    items: [
      {
        id: "dome",
        label: "Dome",
        content: <div>Dome content</div>,
      },
      {
        id: "stays",
        label: "Stays",
        content: <div>Stays content</div>,
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-underline-tabs")).toBeInTheDocument();
  },
};

export const WithIcons: Story = {
  args: {
    showLine: true,
    items: [
      {
        id: "dome",
        label: "Dome",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.2857 0V5.81657C23.3451 7.57371 23.9331 9.57429 23.994 11.6246L24 12V22.2857C24 22.7186 23.8371 23.1351 23.5431 23.4523C23.2483 23.7686 22.8454 23.9631 22.4143 23.9957L22.2857 24H1.71429C1.28143 24 0.864857 23.8371 0.547714 23.5423C0.230571 23.2483 0.0368573 22.8454 0.00428581 22.4143L0 22.2857V12C0 5.37257 5.37257 0 12 0C15.3583 0 18.3943 1.38 20.5714 3.60257V0H22.2857ZM12 1.71429C6.40714 1.71429 1.85657 6.17914 1.71771 11.7386L1.71429 12V22.2857H7.71429V13.7143H6V12H18V13.7143H16.2857V22.2857H22.2857V12C22.2857 6.31971 17.6803 1.71429 12 1.71429ZM14.5714 13.7143H9.42857V22.2857H14.5714V13.7143ZM12 7.71429C12.2271 7.71429 12.4457 7.80429 12.606 7.96543C12.7671 8.12571 12.8571 8.34429 12.8571 8.57143C12.8571 8.79857 12.7671 9.01714 12.606 9.17743C12.4457 9.33857 12.2271 9.42857 12 9.42857C11.7729 9.42857 11.5543 9.33857 11.394 9.17743C11.2329 9.01714 11.1429 8.79857 11.1429 8.57143C11.1429 8.34429 11.2329 8.12571 11.394 7.96543C11.5543 7.80429 11.7729 7.71429 12 7.71429Z" />
          </svg>
        ),
        content: <div>Dome content</div>,
      },
      {
        id: "stays",
        label: "Stays",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2z" />
          </svg>
        ),
        content: <div>Stays content</div>,
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-underline-tabs")).toBeInTheDocument();
  },
};

export const WithDisabledTab: Story = {
  args: {
    showLine: true,
    items: [
      {
        id: "dome",
        label: "Dome",
        content: <div>Dome content</div>,
      },
      {
        id: "stays",
        label: "Stays",
        content: <div>Stays content</div>,
        disabled: true,
      },
      {
        id: "experiences",
        label: "Experiences",
        content: <div>Experiences content</div>,
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-underline-tabs")).toBeInTheDocument();
  },
};
