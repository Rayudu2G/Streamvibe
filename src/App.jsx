import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import { shows } from "./data/shows";

export default function App() {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const matches = shows.filter((s) =>
    (s.title + " " + s.genre).toLowerCase().includes(query),
  );
  return (
    <div id="home">
      <Navbar onSearch={setSearch} />
      <main>
        <Hero show={shows[0]} />
        {query ? (
          matches.length ? (
            <ShowRow title="Search results" shows={matches} />
          ) : (
            <p className="shelf">No shows found.</p>
          )
        ) : (
          <>
            <ShowRow
              title="Trending Now"
              shows={shows.filter((s) => s.trending)}
            />
            <ShowRow
              title="Comedy"
              shows={shows.filter((s) => s.genre === "Comedy")}
            />
            <ShowRow
              title="Top Rated"
              shows={shows
                .filter((s) => s.rating >= 8.5)
                .sort((a, b) => b.rating - a.rating)}
            />
          </>
        )}
      </main>
    </div>
  );
}
