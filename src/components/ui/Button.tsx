import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "outline" | "quiet" };

export function Button({ variant = "primary", className = "", type = "button", ...props }: Props) {
  const base = "inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[11px] px-5 text-[13px] font-[650] no-underline shadow-[0_5px_14px_#143e380d] transition-[transform,box-shadow,background,color] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_#143e381c]";
  const styles = {
    primary: `${base} bg-[linear-gradient(135deg,#174a42,#0c746a)] text-white hover:bg-[linear-gradient(135deg,#0f6259,#088f80)]`,
    outline: `${base} border border-[#c9ddd5] bg-[rgba(255,255,255,0.55)] text-[#31534d] hover:bg-white`,
    quiet: "min-h-[38px] px-3 border border-[#e0eae5] bg-white text-[#48675f] cursor-pointer",
  };
  return <button type={type} className={`${styles[variant]} ${className}`.trim()} {...props} />;
}
