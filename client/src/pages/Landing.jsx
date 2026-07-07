import { Link } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import { useAuth } from '../context/AuthContext';
import { getDashboardPath } from '../components/GuestRoute';

const features = [
  {
    icon: '🎓',
    title: 'College Directory',
    desc: 'Browse verified students and alumni from your college — filter by course, year, and skills.',
  },
  {
    icon: '💬',
    title: 'Real-time Chat',
    desc: 'Message mentors and peers instantly. Get career advice, referrals, and guidance one-on-one.',
  },
  {
    icon: '💼',
    title: 'Opportunities Board',
    desc: 'Discover internships, jobs, and freelance gigs posted by alumni in your network.',
  },
  {
    icon: '🔗',
    title: 'Profile & Links',
    desc: 'Showcase your skills, bio, LinkedIn, and portfolio so others can find and connect with you.',
  },
  {
    icon: '🌙',
    title: 'Light & Dark Mode',
    desc: 'Comfortable browsing day or night with a theme that follows your preference.',
  },
  {
    icon: '🔒',
    title: 'College-only Access',
    desc: 'Your directory is scoped to your institution — relevant connections, not random noise.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Create your account',
    desc: 'Sign up with your email and complete a quick onboarding with your college details.',
  },
  {
    num: '02',
    title: 'Build your profile',
    desc: 'Add your course, skills, bio, and links so alumni and students know who you are.',
  },
  {
    num: '03',
    title: 'Connect & grow',
    desc: 'Explore the directory, start conversations, and apply to opportunities from your network.',
  },
];

const audiences = [
  {
    role: 'For Students',
    icon: '📚',
    points: [
      'Find seniors and alumni in your field',
      'Ask for internship referrals and mock interviews',
      'Discover openings before they hit job boards',
    ],
  },
  {
    role: 'For Alumni',
    icon: '🚀',
    points: [
      'Give back by mentoring the next generation',
      'Post jobs and internships for your college',
      'Reconnect with classmates and juniors',
    ],
  },
];

const testimonials = [
  {
    quote: 'I found a summer internship through an LPU alumnus I messaged on Alumniverse. The chat made it feel personal.',
    name: 'Rahul S.',
    detail: 'B.Tech CSE, 2026',
  },
  {
    quote: 'Posting opportunities for juniors takes minutes. Way better than scattered WhatsApp groups.',
    name: 'Ananya M.',
    detail: 'Software Engineer, Alumni',
  },
  {
    quote: 'The college directory helped me connect with people in my course I never knew existed on campus.',
    name: 'Priya K.',
    detail: 'B.Tech CSE, 2027',
  },
];

const stats = [
  { value: '500+', label: 'Students & alumni' },
  { value: '50+', label: 'Opportunities posted' },
  { value: '1K+', label: 'Messages sent' },
];

const Landing = () => {
  const { user, loading } = useAuth();
  const dashboardPath = user ? getDashboardPath(user) : '/directory';

  const primaryCta = !loading && user ? (
    <Link to={dashboardPath} className="btn btn-primary btn-lg">
      Go to Dashboard
    </Link>
  ) : (
    <Link to="/signup" className="btn btn-primary btn-lg">
      Get Started Free
    </Link>
  );

  const secondaryCta = !loading && user ? null : (
    <Link to="/login" className="btn btn-outline btn-lg">
      I already have an account
    </Link>
  );

  return (
    <div className="landing">
      <header className="landing-header">
        <Link to="/" className="landing-brand">
          <span className="landing-logo-mark">A</span>
          <span className="landing-logo-text">Alumniverse</span>
        </Link>
        <nav className="landing-nav">
          <a href="#features" className="landing-nav-link">Features</a>
          <a href="#how-it-works" className="landing-nav-link">How it works</a>
          <ThemeToggle />
          {!loading && user ? (
            <Link to={dashboardPath} className="btn btn-primary btn-sm">
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}
        </nav>
      </header>

      <section className="landing-hero">
        <div className="landing-hero-glow" aria-hidden="true" />
        <div className="landing-hero-inner">
          <div className="landing-hero-content">
            <span className="landing-badge">College alumni network</span>
            <h1>
              Your college community,
              <span className="landing-gradient-text"> connected.</span>
            </h1>
            <p className="landing-hero-lead">
              Alumniverse brings students and alumni from the same college together —
              to network, mentor, chat, and discover real opportunities from people who share your roots.
            </p>
            <div className="hero-actions">
              {primaryCta}
              {secondaryCta}
            </div>
            <div className="landing-hero-stats">
              {stats.map((s) => (
                <div key={s.label} className="landing-stat">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="landing-hero-visual" aria-hidden="true">
            <div className="landing-preview-card landing-preview-card-1">
              <div className="landing-preview-avatar">RS</div>
              <div>
                <strong>Rahul Sharma</strong>
                <span>B.Tech CSE · Student</span>
              </div>
            </div>
            <div className="landing-preview-card landing-preview-card-2">
              <div className="landing-preview-tag">Internship</div>
              <strong>Frontend Developer Intern</strong>
              <span>Posted by LPU Alumni · Remote</span>
            </div>
            <div className="landing-preview-card landing-preview-card-3">
              <p>"Happy to help with referrals — feel free to reach out!"</p>
              <span>— Ananya, Class of 2020</span>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="landing-section">
        <div className="landing-section-head">
          <span className="landing-section-label">Features</span>
          <h2>Everything you need to stay connected</h2>
          <p>Built for college communities — not generic social networks.</p>
        </div>
        <div className="landing-features-grid">
          {features.map((f) => (
            <article key={f.title} className="landing-feature-card">
              <span className="landing-feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="landing-section landing-section-alt">
        <div className="landing-section-head">
          <span className="landing-section-label">How it works</span>
          <h2>Up and running in minutes</h2>
          <p>Three simple steps to join your college network on Alumniverse.</p>
        </div>
        <div className="landing-steps">
          {steps.map((step) => (
            <article key={step.num} className="landing-step">
              <span className="landing-step-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section">
        <div className="landing-audience-grid">
          {audiences.map((a) => (
            <article key={a.role} className="landing-audience-card">
              <span className="landing-audience-icon">{a.icon}</span>
              <h3>{a.role}</h3>
              <ul>
                {a.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section landing-section-alt">
        <div className="landing-section-head">
          <span className="landing-section-label">Community</span>
          <h2>Loved by students & alumni</h2>
        </div>
        <div className="landing-testimonials">
          {testimonials.map((t) => (
            <blockquote key={t.name} className="landing-testimonial">
              <p>"{t.quote}"</p>
              <footer>
                <strong>{t.name}</strong>
                <span>{t.detail}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="landing-cta">
        <div className="landing-cta-inner">
          <h2>Ready to join your college network?</h2>
          <p>Free to sign up. Connect with your campus community today.</p>
          <div className="hero-actions">
            {primaryCta}
            {!loading && !user && (
              <Link to="/login" className="btn btn-outline btn-lg">Login</Link>
            )}
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="landing-footer-grid">
          <div className="landing-footer-brand">
            <span className="landing-logo-mark">A</span>
            <strong>Alumniverse</strong>
            <p>Connect with your college alumni & students.</p>
          </div>
          <div className="landing-footer-links">
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
          </div>
          <div className="landing-footer-links">
            <h4>Account</h4>
            {!loading && user ? (
              <Link to={dashboardPath}>Dashboard</Link>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/signup">Sign Up</Link>
              </>
            )}
          </div>
        </div>
        <div className="landing-footer-bottom">
          <p>© 2026 Alumniverse. Built with MERN Stack.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
