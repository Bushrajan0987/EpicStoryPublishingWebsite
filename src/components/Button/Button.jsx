import React from "react";
import { COLORS } from "../../utils/colors";

const Button = React.forwardRef(({ 
  className = "", 
  variant = "default", 
  size = "default",
  children, 
  ...props 
}, ref) => {
  const baseStyles = "inline-flex items-center justify-center rounded-md font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
  
  const variants = {
    default: "text-white hover:shadow-xl cursor-pointer",
    outline: "cursor-pointer",
    ghost: "hover:bg-gray-100 hover:text-gray-900 cursor-pointer",
    link: "text-primary underline-offset-4 hover:underline cursor-pointer"
  };
  
  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3 text-sm",
    lg: "h-11 rounded-md px-8 text-lg",
    icon: "h-10 w-10"
  };
  
  return (
    <button
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      style={variant === 'default' ? { backgroundColor: COLORS.primary, ...props.style } : props.style}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = "Button";

export { Button };