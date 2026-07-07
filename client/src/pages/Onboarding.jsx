import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';

const Onboarding = () => {
  const { updateUser } = useAuth();
  const navigate = useNavigate();
  const [colleges, setColleges] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    role: 'student',
    college: '',
    course: '',
    graduationYear: new Date().getFullYear(),
    bio: '',
    skills: '',
    photo: '',
    linkedinUrl: '',
    portfolioUrl: '',
  });

  useEffect(() => {
    api.get('/colleges').then(({ data }) => setColleges(data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = {
        ...form,
        graduationYear: Number(form.graduationYear),
        skills: form.skills
          ? form.skills.split(',').map((s) => s.trim()).filter(Boolean)
          : [],
      };

      const { data } = await api.put('/users/onboarding', payload);
      updateUser(data);
      navigate('/directory');
    } catch (err) {
      setError(err.response?.data?.message || 'Onboarding failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <ThemeToggle className="theme-toggle-fixed" />
      <div className="auth-card auth-card-wide">
        <h1>Complete Your Profile</h1>
        <p className="auth-subtitle">Tell us about yourself to connect with your college</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>
              <input
                id="fullName"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="role">I am a *</label>
              <select id="role" name="role" value={form.role} onChange={handleChange} required>
                <option value="student">Student</option>
                <option value="alumni">Alumni</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="college">College *</label>
            <select id="college" name="college" value={form.college} onChange={handleChange} required>
              <option value="">Select your college</option>
              {colleges.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name} — {c.city}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="course">Course / Branch *</label>
              <input
                id="course"
                name="course"
                value={form.course}
                onChange={handleChange}
                required
                placeholder="e.g. B.Tech CSE"
              />
            </div>
            <div className="form-group">
              <label htmlFor="graduationYear">Graduation Year *</label>
              <input
                id="graduationYear"
                name="graduationYear"
                type="number"
                value={form.graduationYear}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="bio">Bio *</label>
            <textarea
              id="bio"
              name="bio"
              value={form.bio}
              onChange={handleChange}
              required
              maxLength={300}
              rows={3}
              placeholder="Tell others about yourself..."
            />
          </div>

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

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="linkedinUrl">LinkedIn URL</label>
              <input
                id="linkedinUrl"
                name="linkedinUrl"
                value={form.linkedinUrl}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/..."
              />
            </div>
            <div className="form-group">
              <label htmlFor="portfolioUrl">Portfolio URL</label>
              <input
                id="portfolioUrl"
                name="portfolioUrl"
                value={form.portfolioUrl}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Saving...' : 'Complete Onboarding'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Onboarding;
