export function AdForm() {
  return (
    <form className="card grid">
      <h2>Create Campaign</h2>
      <input placeholder="Campaign name" />
      <input placeholder="Budget" type="number" />
      <select><option>Feed</option><option>Story</option><option>Reel</option></select>
      <input placeholder="Target locations (comma-separated)" />
      <button type="submit">Submit for Review</button>
    </form>
  );
}
