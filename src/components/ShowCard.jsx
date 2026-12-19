export default function ShowCard({ show }) {
  return (
    <article>
      <img src={show.poster} alt="" />
      <h3>{show.title}</h3>
      <small>
        {show.year} · {show.genre}
      </small>
      <b>★ {show.rating}</b>
    </article>
  );
}
