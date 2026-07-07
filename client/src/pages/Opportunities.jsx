import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const typeLabels = {
  internship: 'Internship',
  job: 'Job',
  freelance: 'Freelance',
  other: 'Other',
};

const emptyForm = {
  title: '',
  type: 'internship',
  company: '',
  description: '',
  location: '',
  mode: 'remote',
  applicationLink: '',
  contactEmail: '',
  deadline: '',
  stipend: '',
};

const Opportunities = () => {
  const { user } = useAuth();
  const [opportunities, setOpportunities] = useState([]);
  const [type, setType] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [posting, setPosting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const fetchOpportunities = useCallback(async () => {
    setLoading(true);
    try {
      const params = type ? { type } : {};
      const { data } = await api.get('/opportunities', { params });
      setOpportunities(data);
    } finally {
      setLoading(false);
    }
  }, [type]);

  useEffect(() => {
    fetchOpportunities();
  }, [fetchOpportunities]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOpenForm = () => {
    setShowForm(true);
    setFormError('');
    setSuccessMsg('');
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setForm(emptyForm);
    setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setPosting(true);

    try {
      const payload = {
        ...form,
        deadline: form.deadline || undefined,
      };
      await api.post('/opportunities', payload);
      setForm(emptyForm);
      setShowForm(false);
      setSuccessMsg('Opportunity posted successfully!');
      fetchOpportunities();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to post');
    } finally {
      setPosting(false);
    }
  };

  if (showForm) {
    return (
      <div className="main-content">
        <div className="opp-form-header">
          <button type="button" onClick={handleCloseForm} className="btn btn-ghost opp-back-btn">
            ← Back to Opportunities
          </button>
        </div>

        <div className="auth-card auth-card-wide opp-form-card">
          <h1>Post Opportunity</h1>
          <p className="auth-subtitle">
            Share an internship, job, or opportunity with everyone at your college
          </p>

          {formError && <div className="alert alert-error">{formError}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="title">Title *</label>
                <input id="title" name="title" value={form.title} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="type">Type *</label>
                <select id="type" name="type" value={form.type} onChange={handleChange}>
                  <option value="internship">Internship</option>
                  <option value="job">Job</option>
                  <option value="freelance">Freelance</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="company">Company *</label>
                <input id="company" name="company" value={form.company} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="location">Location *</label>
                <input id="location" name="location" value={form.location} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="mode">Mode *</label>
                <select id="mode" name="mode" value={form.mode} onChange={handleChange}>
                  <option value="remote">Remote</option>
                  <option value="onsite">Onsite</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="stipend">Stipend / Salary</label>
                <input
                  id="stipend"
                  name="stipend"
                  value={form.stipend}
                  onChange={handleChange}
                  placeholder="e.g. ₹25k/month"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Role details, requirements, etc."
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="applicationLink">Application Link</label>
                <input
                  id="applicationLink"
                  name="applicationLink"
                  value={form.applicationLink}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="contactEmail">Contact Email</label>
                <input
                  id="contactEmail"
                  name="contactEmail"
                  type="email"
                  value={form.contactEmail}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="deadline">Deadline</label>
              <input
                id="deadline"
                name="deadline"
                type="date"
                value={form.deadline}
                onChange={handleChange}
              />
            </div>

            <div className="opp-form-actions">
              <button type="button" onClick={handleCloseForm} className="btn btn-outline">
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={posting}>
                {posting ? 'Posting...' : 'Post Opportunity'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="page-header">
        <div>
          <h1>Opportunities</h1>
          <p>Share & discover internships, jobs & more at {user.college?.name}</p>
        </div>
        <button type="button" onClick={handleOpenForm} className="btn btn-primary">
          + Post Opportunity
        </button>
      </div>

      {successMsg && (
        <div className="alert alert-success">{successMsg}</div>
      )}

      <div className="filters">
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All Types</option>
          <option value="internship">Internship</option>
          <option value="job">Job</option>
          <option value="freelance">Freelance</option>
          <option value="other">Other</option>
        </select>
      </div>

      {loading ? (
        <div className="page-loading">Loading...</div>
      ) : opportunities.length === 0 ? (
        <div className="empty-state">
          <p>No opportunities posted yet. Be the first to share one!</p>
          <button type="button" onClick={handleOpenForm} className="btn btn-primary">
            + Post Opportunity
          </button>
        </div>
      ) : (
        <div className="opp-grid">
          {opportunities.map((opp) => (
            <Link key={opp._id} to={`/opportunities/${opp._id}`} className="opp-card">
              <div className="opp-card-top">
                <span className={`badge badge-${opp.type}`}>{typeLabels[opp.type]}</span>
                <span className="opp-mode">{opp.mode}</span>
              </div>
              <h3>{opp.title}</h3>
              <p className="opp-company">{opp.company}</p>
              <p className="opp-location">{opp.location}</p>
              <p className="opp-by">
                Posted by {opp.postedBy?.fullName}
                <span className={`badge badge-${opp.postedBy?.role} badge-sm`}>
                  {opp.postedBy?.role}
                </span>
              </p>
              {opp.deadline && (
                <p className="opp-deadline">
                  Deadline: {new Date(opp.deadline).toLocaleDateString()}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Opportunities;
