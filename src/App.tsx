import { useState } from "react";
import { ButtonPrimary } from "./components/ButtonPrimary/ButtonPrimary";
import { ButtonSecondary } from "./components/ButtonSecondary/ButtonSecondary";
import { ButtonTertiary } from "./components/ButtonTertiary/ButtonTertiary";
import { ToggleSwitch } from "./components/ToggleSwitch/ToggleSwitch";
import "./styles/preview.css";

export function App() {
  const [pressed, setPressed] = useState(0);
  const [checked, setChecked] = useState(false);

  return (
    <main className="preview">
      <ButtonPrimary onClick={() => setPressed((count) => count + 1)} />
      <ButtonSecondary onClick={() => setPressed((count) => count + 1)} />
      <ButtonTertiary onClick={() => setPressed((count) => count + 1)} />
      <ToggleSwitch checked={checked} onCheckedChange={setChecked} />
      <p className="preview__status">Pressed {pressed} times</p>
    </main>
  );
}
