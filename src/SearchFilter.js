import { useState } from "react";

const users = ["Rahul", "Ramesh", "Rita", "John", "Jiya"];

export default function SearchFilter() {
  const [query, setQuery] = useState("");

  var filtered = users.filter((user) =>
    user.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <div>
      <input
        type="text"
        placeholder="Search name"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {filtered.map((user) => {
          return <li key={user}>{user}</li>;
        })}
      </ul>
    </div>
  );
}
