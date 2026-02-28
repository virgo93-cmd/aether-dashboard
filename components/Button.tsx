import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline";
  children: React.ReactNode;
}

export const Button = ({ variant = "primary", children, ...props }: ButtonProps) => {
  const baseStyles = "px-6 py-2.5 rounded-lg font-bold transition-all duration-200 active:scale-95 cursor-pointer";
  
  const variants = {
    primary: "bg-cyber-green text-black hover:shadow-[0_0_20px_rgba(0,255,163,0.4)]",
    outline: "border border-white/10 text-white hover:bg-white/5",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]}`} 
      {...props}
    >
      {children}
    </button>
  );
};