import { Link } from 'react-router-dom';
import { getInitials } from '../utils/chatHelpers';

const UserCard = ({ user }) => {
  const skills = user.skills?.slice(0, 3) || [];

  return (
    <article className="directory-card">
      <div className="directory-card-accent" />

      <div className="directory-card-header">
        <div className={`directory-card-avatar avatar-${user.role}`}>
          {user.photo ? (
            <img src={user.photo} alt={user.fullName} />
          ) : (
            getInitials(user.fullName)
          )}
        </div>
        <div className="directory-card-title">
          <h3>{user.fullName}</h3>
          <span className={`badge badge-${user.role}`}>{user.role}</span>
        </div>
      </div>

      <div className="directory-card-details">
        <div className="directory-detail">
          <span className="directory-detail-label">Course</span>
          <span>{user.course}</span>
        </div>
        <div className="directory-detail">
          <span className="directory-detail-label">Class of</span>
          <span>{user.graduationYear}</span>
        </div>
      </div>

      {user.bio && (
        <p className="directory-card-bio">{user.bio}</p>
      )}

      {skills.length > 0 && (
        <div className="directory-card-skills">
          {skills.map((skill) => (
            <span key={skill} className="skill-tag">{skill}</span>
          ))}
          {user.skills.length > 3 && (
            <span className="skill-tag skill-tag-more">+{user.skills.length - 3}</span>
          )}
        </div>
      )}

      <div className="directory-card-actions">
        <Link to={`/profile/${user._id}`} className="btn btn-outline btn-sm">
          View Profile
        </Link>
        <Link to={`/chat/${user._id}`} className="btn btn-primary btn-sm">
          Message
        </Link>
      </div>
    </article>
  );
};

export default UserCard;
