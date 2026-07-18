import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const floatingItems = [
  { label: 'OOP', icon: '{ }', color: '#7C3AED', delay: '0s' },
  { label: 'DSA', icon: '⟁', color: '#0EA5E9', delay: '0.5s' },
  { label: 'DBMS', icon: '🗄', color: '#EC4899', delay: '1s' },
  { label: 'OS', icon: '⚙', color: '#F59E0B', delay: '1.5s' },
  { label: 'Trees', icon: '🌲', color: '#10B981', delay: '2s' },
  { label: 'Arrays', icon: '[ ]', color: '#F43F5E', delay: '2.5s' },
];

const topics = [
  { id: 'OOP', label: 'OOP', desc: 'Classes · Inheritance · Polymorphism', color: '#7C3AED', bg: '#EDE9FE' },
  { id: 'DSA', label: 'DSA', desc: 'Trees · Graphs · Sorting', color: '#0284C7', bg: '#E0F2FE' },
  { id: 'Operating Systems', label: 'OS', desc: 'Processes · Memory · Scheduling', color: '#DB2777', bg: '#FCE7F3' },
  { id: 'DBMS', label: 'DBMS', desc: 'SQL · Normalization · Indexing', color: '#059669', bg: '#D1FAE5' },
];

const difficulties = ['Easy', 'Medium', 'Hard'];
const diffColors = {
  Easy: { bg: '#D1FAE5', color: '#065F46' },
  Medium: { bg: '#FEF3C7', color: '#92400E' },
  Hard: { bg: '#FEE2E2', color: '#991B1B' }
};

export default function HomePage() {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleStart = () => {
    if (!selectedTopic || !selectedDifficulty) {
      alert('Please select a topic and difficulty first!');
      return;
    }
    navigate('/question', { state: { topic: selectedTopic, difficulty: selectedDifficulty } });
  };

  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.nav}>
        <span style={styles.logo}>AI Interview Prep ✨</span>
        <div style={styles.navRight}>
          <span style={styles.greeting}>Hi, {user?.name} 👋</span>
          <button style={styles.logoutBtn} onClick={logout}>Logout</button>
        </div>
      </nav>

      {/* Hero */}
      <div style={styles.hero}>
        {floatingItems.map((item, i) => (
          <div key={i} style={{
            ...styles.floatingCard,
            ...floatingPositions[i],
            color: item.color,
            animationDelay: item.delay
          }}>
            <span style={{ fontSize: '20px' }}>{item.icon}</span>
            <span style={{ fontSize: '14px', fontWeight: '600' }}>{item.label}</span>
          </div>
        ))}
        <div style={styles.heroContent}>
          <div style={styles.badge}>✨ AI-powered · 100% free</div>
          <h1 style={styles.heroTitle}>Crack your CS interview<br />with AI feedback 🚀</h1>
          <p style={styles.heroSub}>Practice OOP, DSA, OS and DBMS questions.<br />Get instant AI scoring and feedback.</p>
        </div>
      </div>

      {/* Topic Selection */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Choose a topic</h2>
        <div style={styles.topicGrid}>
          {topics.map((topic) => (
            <div
              key={topic.id}
              onClick={() => setSelectedTopic(topic.id)}
              style={{
                ...styles.topicCard,
                background: topic.bg,
                border: selectedTopic === topic.id
                  ? `2px solid ${topic.color}`
                  : '2px solid transparent',
                transform: selectedTopic === topic.id ? 'scale(1.03)' : 'scale(1)'
              }}
            >
              <p style={{ ...styles.topicLabel, color: topic.color }}>{topic.label}</p>
              <p style={{ ...styles.topicDesc, color: topic.color }}>{topic.desc}</p>
              {selectedTopic === topic.id && (
                <span style={{ ...styles.checkmark, background: topic.color }}>✓</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Difficulty Selection */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Choose difficulty</h2>
        <div style={styles.diffRow}>
          {difficulties.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDifficulty(d)}
              style={{
                ...styles.diffBtn,
                background: diffColors[d].bg,
                color: diffColors[d].color,
                border: selectedDifficulty === d
                  ? `2px solid ${diffColors[d].color}`
                  : '2px solid transparent',
                transform: selectedDifficulty === d ? 'scale(1.05)' : 'scale(1)'
              }}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Start Button */}
      <div style={{ textAlign: 'center', padding: '1.5rem 1rem 3rem' }}>
        <button onClick={handleStart} style={styles.startBtn}>
          Start session →
        </button>
      </div>
    </div>
  );
}

const floatingPositions = [
  { top: '100px', left: '5%' },
  { top: '80px', right: '5%' },
  { top: '200px', left: '2%' },
  { top: '180px', right: '3%' },
  { top: '300px', left: '6%' },
  { top: '280px', right: '4%' },
];

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(-45deg, #FFE0F7, #E8D5FF, #D5E8FF, #D5FFE8)',
    backgroundSize: '400% 400%',
    animation: 'gradientShift 8s ease infinite',
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.2rem 2.5rem',
    background: 'rgba(255,255,255,0.7)',
    backdropFilter: 'blur(10px)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    borderBottom: '1px solid rgba(255,255,255,0.5)'
  },
  logo: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#7C3AED'
  },
  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px'
  },
  greeting: {
    fontSize: '16px',
    color: '#4B5563',
    fontWeight: '500'
  },
  logoutBtn: {
    background: 'white',
    border: '1.5px solid #E5E7EB',
    borderRadius: '20px',
    padding: '8px 20px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#6B7280',
    cursor: 'pointer'
  },
  hero: {
    position: 'relative',
    height: '380px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  },
  floatingCard: {
    position: 'absolute',
    background: 'white',
    borderRadius: '16px',
    padding: '10px 18px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
    animation: 'floatAnim 3s ease-in-out infinite',
    fontWeight: '600',
    fontSize: '14px'
  },
  heroContent: {
    textAlign: 'center',
    zIndex: 1,
    padding: '0 1rem'
  },
  badge: {
    display: 'inline-block',
    background: 'white',
    borderRadius: '20px',
    padding: '6px 18px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#7C3AED',
    marginBottom: '16px',
    boxShadow: '0 2px 8px rgba(124,58,237,0.2)'
  },
  heroTitle: {
    fontSize: '44px',
    fontWeight: '700',
    color: '#1a1a2e',
    margin: '0 0 12px',
    lineHeight: '1.3'
  },
  heroSub: {
    fontSize: '18px',
    color: '#4B5563',
    lineHeight: '1.7'
  },
  section: {
    maxWidth: '860px',
    margin: '0 auto',
    padding: '0 1.5rem 2rem'
  },
  sectionTitle: {
    fontSize: '22px',
    fontWeight: '600',
    color: '#1a1a2e',
    marginBottom: '14px'
  },
  topicGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px'
  },
  topicCard: {
    borderRadius: '20px',
    padding: '28px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    position: 'relative'
  },
  topicLabel: {
    fontSize: '22px',
    fontWeight: '700',
    margin: '0 0 6px'
  },
  topicDesc: {
    fontSize: '15px',
    margin: '0',
    opacity: 0.8
  },
  checkmark: {
    position: 'absolute',
    top: '14px',
    right: '14px',
    color: 'white',
    width: '26px',
    height: '26px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px',
    fontWeight: '700'
  },
  diffRow: {
    display: 'flex',
    gap: '14px'
  },
  diffBtn: {
    flex: 1,
    padding: '16px',
    borderRadius: '14px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  },
  startBtn: {
    background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
    color: 'white',
    border: 'none',
    padding: '16px 48px',
    borderRadius: '25px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(124,58,237,0.4)'
  }
};