import "./SearchBar.css";
export default function SearchBar({ value, onChange, placeholder = "Search by title or id" }) {
  return (
    <label className="search-box">
      <input
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
