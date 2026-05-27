import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="empty-panel">
      <p>We could not find that page.</p>
      <Link to="/" className="primary-button">
        Return home
      </Link>
    </div>
  );
}
