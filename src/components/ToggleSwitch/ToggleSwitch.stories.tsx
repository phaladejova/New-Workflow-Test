import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { useArgs } from "storybook/preview-api";
import { ToggleSwitch } from "./ToggleSwitch";

const meta = {
  title: "Toggle Switch",
  component: ToggleSwitch,
  tags: ["ai-generated"],
  args: {
    size: "Small",
    state: "Enabled",
    checked: false,
  },
  argTypes: {
    size: { control: "inline-radio", options: ["Small", "Medium", "Large"] },
    state: {
      control: "inline-radio",
      options: ["Enabled", "Hovered", "Focused", "Pressed", "Disabled"],
    },
    checked: { control: "boolean" },
  },
  parameters: {
    controls: { sort: "none" },
  },
} satisfies Meta<typeof ToggleSwitch>;

export default meta;

type Story = StoryObj<typeof meta>;

/** One story. Size, state, and checked are chosen in Controls. */
export const Switch: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return (
      <ToggleSwitch
        {...args}
        onCheckedChange={(checked) => updateArgs({ checked })}
      />
    );
  },
  play: async ({ canvas }) => {
    const toggle = canvas.getByRole("switch", { name: "Toggle switch" });
    await expect(toggle).toHaveAttribute("aria-checked", "false");
  },
};
