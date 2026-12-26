import { Link } from 'react-router';
import { formatDate } from '../lib/activities';
import CategoryBadge from './CategoryBadge';

export default function ActivityCard({ activity }) {
  return (
    <article className="activity-card">
      <div className="activity-card-meta">
        <CategoryBadge value={activity.category} />
        <span>{activity.duration_minutes}분</span>
      </div>
      <h2><Link to={'/activities/' + activity.id}>{activity.title}</Link></h2>
      <p className="card-description">{activity.description}</p>
      <div className="activity-card-bottom">
        <time dateTime={activity.created_at}>{formatDate(activity.created_at)}</time>
        <Link aria-label={activity.title + ' 자세히 보기'} to={'/activities/' + activity.id}>
          자세히 보기 <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
