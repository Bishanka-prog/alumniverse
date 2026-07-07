import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios';

const typeLabels = {
  internship: 'Internship',
  job: 'Job',
  freelance: 'Freelance',
  other: 'Other',
};

const OpportunityDetail = () => {
  const { id } = useParams();
  const [opp, setOpp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/opportunities/${id}`)
      .then(({ data }) => setOpp(data))
      .catch((err) => setError(err.response?.data?.message || 'Not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page-loading">Loading...</div>;

  if (error) {
    return (
      <div className="main-content">
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <Link to="/opportunities" className="back-link">← Back to Opportunities</Link>

      <div className="opp-detail">
        <div className="opp-detail-header">
          <span className={`badge badge-${opp.type}`}>{typeLabels[opp.type]}</span>
          <h1>{opp.title}</h1>
          <p className="opp-company">{opp.company}</p>
        </div>

        <div className="opp-meta">
          <span>{opp.location}</span>
          <span>{opp.mode}</span>
          {opp.stipend && <span>{opp.stipend}</span>}
          {opp.deadline && (
            <span>Deadline: {new Date(opp.deadline).toLocaleDateString()}</span>
          )}
        </div>

        <div className="profile-section">
          <h3>Description</h3>
          <p className="opp-description">{opp.description}</p>
        </div>

        <div className="profile-section">
          <h3>Posted By</h3>
          <p>
            {opp.postedBy?.fullName} · {opp.postedBy?.course}
          </p>
        </div>

        <div className="profile-actions">
          {opp.applicationLink && (
            <a href={opp.applicationLink} target="_blank" rel="noreferrer" className="btn btn-primary">
              Apply Now
            </a>
          )}
          {opp.contactEmail && (
            <a href={`mailto:${opp.contactEmail}`} className="btn btn-outline">
              Contact: {opp.contactEmail}
            </a>
          )}
          <Link to={`/chat/${opp.postedBy?._id}`} className="btn btn-outline">
            Message Poster
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OpportunityDetail;
