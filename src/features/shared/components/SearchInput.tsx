import '../styles/Search.css';
import type { ChangeEvent } from "react";

interface Props {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

export const SearchInput = ({ value, placeholder, onChange }: Props) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="search-input-wrapper">
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={handleChange}
        className="search-input"
      />
    </div>
  );
};