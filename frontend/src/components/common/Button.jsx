import React from 'react';

export default function Button({
  children,
  variant = 'primary', // primary, gold, secondary, success, danger, outline, ghost
  size = 'md',        // sm, md, lg
  className = '',
  disabled = false,
  icon = null,
  onClick,
  type = 'button',
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 select-none min-h-[48px]";

  const variantStyles = {
    primary: "bg-brand-navy hover:bg-blue-900 text-white shadow-soft hover:shadow-elevated focus-visible:ring-brand-navy",
    gold: "bg-brand-gold hover:bg-amber-600 text-slate-950 font-semibold shadow-soft hover:shadow-glow-gold focus-visible:ring-brand-gold",
    secondary: "bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 focus-visible:ring-slate-400",
    success: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-soft focus-visible:ring-emerald-500",
    danger: "bg-rose-600 hover:bg-rose-700 text-white shadow-soft focus-visible:ring-rose-500",
    outline: "border-2 border-slate-300 dark:border-slate-700 hover:border-brand-navy hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200",
    ghost: "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300",
    marutham: "bg-marutham hover:bg-marutham-dark text-white shadow-soft focus-visible:ring-marutham",
    neithal: "bg-neithal hover:bg-neithal-dark text-white shadow-soft focus-visible:ring-neithal",
    paalai: "bg-paalai hover:bg-paalai-dark text-white shadow-soft focus-visible:ring-paalai",
    letters: "bg-letters hover:bg-letters-dark text-white shadow-soft focus-visible:ring-letters",
  };

  const sizeStyles = {
    sm: "px-3 py-2 text-sm gap-1.5 min-h-[40px]",
    md: "px-5 py-2.5 text-base gap-2 min-h-[48px]",
    lg: "px-7 py-3 text-lg font-semibold gap-2.5 min-h-[54px] rounded-2xl",
  };

  const disabledStyles = disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : "cursor-pointer";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant] || variantStyles.primary} ${sizeStyles[size] || sizeStyles.md} ${disabledStyles} ${className}`}
      {...props}
    >
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
