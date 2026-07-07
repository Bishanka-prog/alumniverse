import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import UserCard from '../components/UserCard';

const Directory = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [role, setRole] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const params = {};
        if (role) params.role = role;
        if (search) params.search = search;
        const { data } = await api.get('/users/college', { params });
        setUsers(data);
      } catch {
        setUsers([]);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchUsers, 300);
    return () => clearTimeout(timer);
  }, [role, search]);

  const studentCount = users.filter((u) => u.role === 'student').length;
  const alumniCount = users.filter((u) => u.role === 'alumni').length;

  const filters = [
    { id: '', label: 'All', count: users.length },
    { id: 'student', label: 'Students', count: studentCount },
    { id: 'alumni', label: 'Alumni', count: alumniCount },
  ];

  return (
    <div className="directory-page">
      <header className="directory-hero">
        <div className="directory-hero-content">
          <span className="directory-hero-label">Your College Network</span>
          <h1>{user.college?.name || 'College Directory'}</h1>
          <p>Discover and connect with students & alumni from your campus</p>
        </div>
        <div className="directory-stats">
          <div className="directory-stat">
            <strong>{users.length}</strong>
            <span>People</span>
          </div>
          <div className="directory-stat">
            <strong>{studentCount}</strong>
            <span>Students</span>
          </div>
          <div className="directory-stat">
            <strong>{alumniCount}</strong>
            <span>Alumni</span>
          </div>
        </div>
      </header>

      <div className="directory-toolbar">
        <div className="directory-search">
          <span className="directory-search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="directory-filters">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`directory-filter${role === f.id ? ' active' : ''}`}
              onClick={() => setRole(f.id)}
            >
              {f.label}
              <span className="directory-filter-count">{f.count}</span>
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="directory-grid">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="directory-card-skeleton" />
          ))}
        </div>
      ) : users.length === 0 ? (
        <div className="directory-empty">
          <div className="directory-empty-icon">🎓</div>
          <h3>{search || role ? 'No matches found' : 'No one here yet'}</h3>
          <p>
            {search || role
              ? 'Try a different search or filter'
              : 'Be the first to connect — invite friends from your college!'}
          </p>
        </div>
      ) : (
        <div className="directory-grid">
          {users.map((u) => (
            <UserCard key={u._id} user={u} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Directory;
