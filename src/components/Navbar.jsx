export default function Navbar({ onSearch }) {
  return (
    <header>
      <a href="#home" className="brand">
        <i />
        StreamVibe
      </a>
      <nav>
        <a href="#home">Home</a>
        <a href="#trending">Trending</a>
        <a href="#comedy">Comedy</a>
      </nav>
      <label>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="M15 15l6 6" />
        </svg>
        <input
          type="search"
          placeholder="Search shows"
          aria-label="Search shows"
          onChange={(e) => onSearch(e.target.value)}
        />
      </label>
    </header>
  );
}
