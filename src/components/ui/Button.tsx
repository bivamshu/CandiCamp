
import type { ButtonHTMLAttributes } from "react";
import "./Button.css";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  block?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  block = false,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`button button-${variant} ${
        block ? "button-block" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
