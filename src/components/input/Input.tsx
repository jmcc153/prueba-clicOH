interface InputProps {
  name: string;
  id?: string;
  ariaLabel?: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Input = ({ name, id, ariaLabel, placeholder, onChange }: InputProps) => {
  return (
    <input 
      type="text"
      id={id} 
      name={name} 
      aria-label={ariaLabel} 
      placeholder={placeholder} 
      onChange={onChange} 
      className="px-2 py-1 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:w-64 w-full"
    />
  )
}
