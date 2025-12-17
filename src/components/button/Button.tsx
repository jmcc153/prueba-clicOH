interface ButtonProps {
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  ariaCurrent?: boolean | "page";
}
export const Button = ({ onClick, disabled, children, className, ariaLabel, ariaCurrent }: ButtonProps) => {
  return (
    <button 
      onClick={onClick} 
      disabled={disabled} 
      aria-label={ariaLabel}
      aria-disabled={disabled}
      aria-current={ariaCurrent}
      className={`px-3 py-1 cursor-pointer bg-blue-500 text-white rounded focus:outline-none focus:ring-2 focus:ring-blue-300 ${className}`}
    >
      {children}
    </button>
  )
}
