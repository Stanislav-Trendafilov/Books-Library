import type { ComponentProps } from "react";
import styles from "./button.module.css";
import { clsx } from "clsx";

interface ButtonProps extends ComponentProps<"button"> {
  color?: "primary" | "secondary" | "error";
}

export function Button({ color, className, ...buttonProps }: ButtonProps) {
  return (
    <button
      className={clsx(styles.button, color ?? "primary", className)}
      {...buttonProps}
    />
  );
}
