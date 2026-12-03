import type { ButtonHTMLAttributes } from "react";
import "./ToggleSwitch.css";

export type ToggleSwitchSize = "Small" | "Medium" | "Large";
export type ToggleSwitchState =
  | "Enabled"
  | "Hovered"
  | "Focused"
  | "Pressed"
  | "Disabled";

export type ToggleSwitchProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "type"
> & {
  /** Figma size. */
  size?: ToggleSwitchSize;
  /** Figma state. Enabled still reacts to hover, press, and focus. */
  state?: ToggleSwitchState;
  /** Checked is the Figma Type=Checked variant. */
  checked?: boolean;
  /** Called when the switch is toggled. */
  onCheckedChange?: (checked: boolean) => void;
};

export function ToggleSwitch({
  size = "Small",
  state = "Enabled",
  checked = false,
  onCheckedChange,
  className,
  disabled,
  onClick,
  ...rest
}: ToggleSwitchProps) {
  const isDisabled = state === "Disabled" || Boolean(disabled);
  const classes = ["toggle-switch", className].filter(Boolean).join(" ");

  return (
    <button
      className={classes}
      type="button"
      role="switch"
      aria-checked={checked}
      data-size={size}
      data-state={isDisabled ? "Disabled" : state}
      data-checked={checked ? "true" : "false"}
      disabled={isDisabled}
      {...rest}
      {...(rest["aria-label"] ? {} : { "aria-label": "Toggle switch" })}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && !isDisabled) {
          onCheckedChange?.(!checked);
        }
      }}
    >
      <span className="toggle-switch__thumb" />
    </button>
  );
}
