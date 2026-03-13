export default function SearchBar({ onSearch }) {

  return (
    <input
      type="text"
      placeholder="Search by author..."
      className="w-full border p-2 rounded"
      onChange={(e) => onSearch(e.target.value)}
    />
  );

}