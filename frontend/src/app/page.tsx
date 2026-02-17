import Link from 'next/link';
import { FeedCard } from '../components/FeedCard';

export default function HomePage() {
  return (
    <div className="grid grid-2">
      <section className="grid">
        <h1>Insta Clone Feed</h1>
        <FeedCard caption="Public post with hashtags #travel #design" />
        <FeedCard caption="Targeted sponsored campaign for creators" sponsored />
      </section>
      <aside className="grid">
        <div className="card">
          <h3>Navigation</h3>
          <ul>
            <li><Link href="/reels">Reels</Link></li>
            <li><Link href="/explore">Explore</Link></li>
            <li><Link href="/messaging">Messaging</Link></li>
            <li><Link href="/ads">Ads Manager</Link></li>
            <li><Link href="/admin">Admin Panel</Link></li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
