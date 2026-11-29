import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "outline" | "quiet" };

export function Button({ variant = "primary", className = "", type = "button", ...props }: Props) {
  const styles = { primary: "button button-dark", outline: "button button-outline", quiet: "button button-quiet" };
  return <button type={type} className={`${styles[variant]} ${className}`.trim()} {...props} />;
}
