import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const emptyForm = (data = {}) => ({
  fullName: data.fullName || '',
  course: data.course || '',
  graduationYear: data.graduationYear || '',
  bio: data.bio || '',
  skills: data.skills?.join(', ') || '',
  photo: data.photo || '',
  linkedinUrl: data.linkedinUrl || '',
  portfolioUrl: data.portfolioUrl || '',
});

const Profile = () => {
  const { id } = useParams();
  const { user: currentUser, updateUser } = useAuth();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [form, setForm] = useState(emptyForm());

  const isOwn = currentUser._id === id;

  useEffect(() => {
    setLoading(true);
    setEditing(false);
    api
      .get(`/users/${id}`)
      .then(({ data }) => {
        setUser(data);
        setForm(emptyForm(data));
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load profile'))
      .finally(() => setLoading(false));
  }, [id]);

  const initials = user?.fullName
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCancel = () => {
    setForm(emptyForm(user));
    setSaveError('');
    setEditing(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaveError('');
    setSaving(true);

    try {
      const payload = {
        ...form,
        graduationYear: Number(form.graduationYear),
        skills: form.skills
          ? form.skills.split(',').map((s) => s.trim()).filter(Boolean)
          : [],
      };

      const { data } = await api.put('/users/profile', payload);
      setUser(data);
      setForm(emptyForm(data));
      updateUser(data);
      setEditing(false);
    } catch (err) {
      setSaveError(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="page-loading">Loading profile...</div>;

  if (error) {
    return (
      <div className="main-content">
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="main-content profile-page">
      <div className="profile-cover" />

      <div className="profile-shell">
        <div className="profile-top">
          <div className="profile-avatar-lg">
            {user.photo ? (
              <img src={user.photo} alt={user.fullName} />
            ) : (
              <span>{initials}</span>
            )}
          </div>

          <div className="profile-top-info">
            {editing ? (
              <div className="form-group profile-name-input">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
            ) : (
              <h1>{user.fullName}</h1>
            )}

            <div className="profile-meta">
              <span className={`badge badge-${user.role}`}>{user.role}</span>
              <span className="profile-college">{user.college?.name}</span>
            </div>

            {!editing && (
              <p className="profile-subtitle">
                {user.course} · Class of {user.graduationYear}
              </p>
            )}
          </div>

          <div className="profile-top-actions">
            {isOwn ? (
              editing ? (
                <>
                  <button type="button" onClick={handleCancel} className="btn btn-outline">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    form="profile-form"
                    className="btn btn-primary"
                    disabled={saving}
                  >
                    {saving ? 'Saving...' : 'Save Profile'}
                  </button>
                </>
              ) : (
                <button type="button" onClick={() => setEditing(true)} className="btn btn-primary">
                  Edit Profile
                </button>
              )
            ) : (
              <Link to={`/chat/${user._id}`} className="btn btn-primary">
                Send Message
              </Link>
            )}
          </div>
        </div>

        {saveError && <div className="alert alert-error">{saveError}</div>}

        {editing ? (
          <form id="profile-form" className="profile-body" onSubmit={handleSave}>
            <div className="profile-grid">
              <div className="profile-panel">
                <h3>Education</h3>
                <div className="form-group">
                  <label htmlFor="course">Course / Branch</label>
                  <input id="course" name="course" value={form.course} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="graduationYear">Graduation Year</label>
                  <input
                    id="graduationYear"
                    name="graduationYear"
                    type="number"
                    value={form.graduationYear}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="photo">Photo URL</label>
                  <input id="photo" name="photo" value={form.photo} onChange={handleChange} placeholder="https://..." />
                </div>
              </div>

              <div className="profile-panel">
                <h3>About</h3>
                <div className="form-group">
                  <label htmlFor="bio">Bio</label>
                  <textarea
                    id="bio"
                    name="bio"
                    value={form.bio}
                    onChange={handleChange}
                    maxLength={300}
                    rows={5}
                    required
                  />
                  <span className="char-count">{form.bio.length}/300</span>
                </div>
              </div>

              <div className="profile-panel">
                <h3>Skills</h3>
                <div className="form-group">
                  <label htmlFor="skills">Skills (comma separated)</label>
                  <input
                    id="skills"
                    name="skills"
                    value={form.skills}
                    onChange={handleChange}
                    placeholder="React, Python, Design"
                  />
                </div>
              </div>

              <div className="profile-panel">
                <h3>Links</h3>
                <div className="form-group">
                  <label htmlFor="linkedinUrl">LinkedIn</label>
                  <input id="linkedinUrl" name="linkedinUrl" value={form.linkedinUrl} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="portfolioUrl">Portfolio</label>
                  <input id="portfolioUrl" name="portfolioUrl" value={form.portfolioUrl} onChange={handleChange} />
                </div>
              </div>
            </div>
          </form>
        ) : (
          <div className="profile-body">
            <div className="profile-stats">
              <div className="profile-stat">
                <span className="stat-label">Role</span>
                <span className="stat-value">{user.role}</span>
              </div>
              <div className="profile-stat">
                <span className="stat-label">Course</span>
                <span className="stat-value">{user.course}</span>
              </div>
              <div className="profile-stat">
                <span className="stat-label">Graduation</span>
                <span className="stat-value">{user.graduationYear}</span>
              </div>
              {isOwn && (
                <div className="profile-stat">
                  <span className="stat-label">Email</span>
                  <span className="stat-value stat-email">{currentUser.email}</span>
                </div>
              )}
            </div>

            <div className="profile-grid">
              <div className="profile-panel">
                <h3>About</h3>
                <p className="profile-about">{user.bio || 'No bio added yet.'}</p>
              </div>

              <div className="profile-panel">
                <h3>Skills</h3>
                {user.skills?.length > 0 ? (
                  <div className="skill-tags">
                    {user.skills.map((skill) => (
                      <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                ) : (
                  <p className="profile-empty">No skills listed.</p>
                )}
              </div>

              <div className="profile-panel profile-panel-full">
                <h3>Connect</h3>
                <div className="profile-link-cards">
                  {user.linkedinUrl ? (
                    <a href={user.linkedinUrl} target="_blank" rel="noreferrer" className="profile-link-card">
                      <strong>LinkedIn</strong>
                      <span>View profile</span>
                    </a>
                  ) : (
                    <div className="profile-link-card disabled">
                      <strong>LinkedIn</strong>
                      <span>Not added</span>
                    </div>
                  )}
                  {user.portfolioUrl ? (
                    <a href={user.portfolioUrl} target="_blank" rel="noreferrer" className="profile-link-card">
                      <strong>Portfolio</strong>
                      <span>Visit website</span>
                    </a>
                  ) : (
                    <div className="profile-link-card disabled">
                      <strong>Portfolio</strong>
                      <span>Not added</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
