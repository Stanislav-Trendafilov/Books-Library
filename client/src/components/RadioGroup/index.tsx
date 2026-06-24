import type { ComponentProps } from "react";
import basicTheme from "../../assets/basic-theme.png";
import darkTheme from "../../assets/dark-theme.png";
import blueTheme from "../../assets/blue-theme.png";

import styles from "./styles.module.css";

interface RadioOption {
  label: string;
  value: string;
}

const themeImages: Record<string, string> = {
  basic: basicTheme,
  dark: darkTheme,
  blue: blueTheme,
};

export interface RadioGroupProps extends Omit<
  ComponentProps<"input">,
  "onChange"
> {
  name: string;
  onChange: (val: string) => void;
  options: RadioOption[];
}

export function RadioGroup({
  options,
  value,
  onChange,
  ...props
}: RadioGroupProps) {
  return (
    <div className={styles.radioGroup}>
      {options.map((option) => (
        <div className={styles.option}>
          <img
            className={styles.optionImage}
            src={themeImages[option.value]}
          ></img>
          <label className={styles.radioButton} key={option.value}>
            {option.label}
            <input
              type="radio"
              value={option.value}
              onChange={(e) => onChange(e.target.value)}
              checked={value === option.value}
              {...props}
            />
          </label>
        </div>
      ))}
    </div>
  );
}
