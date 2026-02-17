export function FeedCard({ caption, sponsored }: { caption: string; sponsored?: boolean }) {
  return (
    <article className="card">
      {sponsored ? <div className="badge">Sponsored</div> : null}
      <h3>@creator</h3>
      <p>{caption}</p>
      <small>Like • Comment • Share • Save</small>
    </article>
  );
}
