interface SelectProps {
  name: string;
  id?: string;
  ariaLabel?: string;
  options: Option[];
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

interface Option {
  value: string;
  label: string;
}

export const Select = ({ name, id, ariaLabel, options, onChange }: SelectProps) => {
  return (
    <select 
      id={id} 
      name={name} 
      aria-label={ariaLabel} 
      className="px-2 py-1 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:w-64 w-full" 
      onChange={onChange}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
