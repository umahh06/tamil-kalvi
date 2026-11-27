import React from 'react';

export default function Card({
  children,
  className = '',
  hover = false,
  padding = 'p-6',
  onClick,
  ...props
}) {
  const hoverStyles = hover
    ? "transition-all duration-200 hover:-translate-y-1 hover:shadow-elevated cursor-pointer"
    : "";

  return (
    <div
      onClick={onClick}
      className={`bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-soft ${hoverStyles} ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
