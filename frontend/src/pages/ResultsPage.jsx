
import { useLocation, useNavigate } from 'react-router-dom';

export default function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const { topic, difficulty, question, userAnswer, score, feedback, modelAnswer } = location.state || {};

  if (!score) {
    navigate('/');
    return null;
  }

  const getScoreColor = (s) => {
    if (s >= 8) return { color: '#059669', bg: '#D1FAE5' };
    if (s >= 5) return { color: '#D97706', bg: '#FEF3C7' };
    return { color: '#DC2626', bg: '#FEE2E2' };
  };

  const getScoreEmoji = (s) => {
    if (s >= 8) return '🎉';
    if (s >= 5) return '👍';
    return '💪';
  };

  const getScoreLabel = (s) => {
    if (s >= 8) return 'Excellent!';
    if (s >= 5) return 'Good effort!';
    return 'Keep practicing!';
  };

  const scoreStyle = getScoreColor(score);

  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.nav}>
        <span style={styles.logo}>AI Interview Prep ✨</span>
        <button style={styles.homeBtn} onClick={() => navigate('/')}>
          🏠 Home
        </button>
      </nav>

      <div style={styles.container}>

        {/* Score Card */}
        <div style={styles.scoreCard}>
          <div style={{
            ...styles.scoreBadge,
            background: scoreStyle.bg,
            color: scoreStyle.color
          }}>
            <span style={styles.scoreNumber}>{score}</span>
            <span style={styles.scoreTotal}>/10</span>
          </div>
          <h2 style={{ ...styles.scoreLabel, color: scoreStyle.color }}>
            {getScoreEmoji(score)} {getScoreLabel(score)}
          </h2>
          <div style={styles.topicRow}>
            <span style={styles.topicBadge}>{topic}</span>
            <span style={styles.topicBadge}>{difficulty}</span>
          </div>
        </div>

        {/* Question recap */}
        <div style={styles.card}>
          <p style={styles.cardLabel}>📋 Question</p>
          <p style={styles.cardText}>{question}</p>
        </div>

        {/* Your answer */}
        <div style={styles.card}>
          <p style={styles.cardLabel}>✏️ Your Answer</p>
          <p style={styles.cardText}>{userAnswer}</p>
        </div>

        {/* Feedback */}
        <div style={{ ...styles.card, background: '#FEF3C7', border: '1.5px solid #FCD34D' }}>
          <p style={{ ...styles.cardLabel, color: '#92400E' }}>💡 AI Feedback</p>
          <p style={{ ...styles.cardText, color: '#78350F' }}>{feedback}</p>
        </div>

        {/* Model Answer */}
        <div style={{ ...styles.card, background: '#EDE9FE', border: '1.5px solid #C4B5FD' }}>
          <p style={{ ...styles.cardLabel, color: '#5B21B6' }}>⭐ Model Answer</p>
          <p style={{ ...styles.cardText, color: '#4C1D95' }}>{modelAnswer}</p>
        </div>

        {/* Action Buttons */}
        <div style={styles.actionRow}>
          <button
            onClick={() => navigate('/question', { state: { topic, difficulty } })}
            style={styles.nextBtn}
          >
            Next question →
          </button>
          <button
            onClick={() => navigate('/')}
            style={styles.homeActionBtn}
          >
            Change topic
          </button>
        </div>

      </div>
    </div>
  );
}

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
  logo: { fontSize: '20px', fontWeight: '700', color: '#7C3AED' },
  homeBtn: {
    background: 'white',
    border: '1.5px solid #E5E7EB',
    borderRadius: '20px',
    padding: '8px 20px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#6B7280',
    cursor: 'pointer'
  },
  container: {
    maxWidth: '720px',
    margin: '0 auto',
    padding: '2rem 1.5rem 4rem'
  },
  scoreCard: {
    background: 'white',
    borderRadius: '24px',
    padding: '2rem',
    textAlign: 'center',
    marginBottom: '16px',
    boxShadow: '0 4px 20px rgba(124,58,237,0.12)'
  },
  scoreBadge: {
    display: 'inline-flex',
    alignItems: 'baseline',
    gap: '4px',
    borderRadius: '20px',
    padding: '12px 28px',
    marginBottom: '12px'
  },
  scoreNumber: {
    fontSize: '48px',
    fontWeight: '700',
    lineHeight: 1
  },
  scoreTotal: {
    fontSize: '20px',
    fontWeight: '500',
    opacity: 0.7
  },
  scoreLabel: {
    fontSize: '22px',
    fontWeight: '700',
    margin: '0 0 12px'
  },
  topicRow: {
    display: 'flex',
    gap: '8px',
    justifyContent: 'center'
  },
  topicBadge: {
    background: '#EDE9FE',
    color: '#7C3AED',
    padding: '4px 14px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '600'
  },
  card: {
    background: 'white',
    borderRadius: '20px',
    padding: '24px',
    marginBottom: '12px',
    boxShadow: '0 2px 12px rgba(124,58,237,0.08)'
  },
  cardLabel: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#9CA3AF',
    margin: '0 0 10px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  cardText: {
    fontSize: '15px',
    color: '#1a1a2e',
    lineHeight: '1.7',
    margin: '0'
  },
  actionRow: {
    display: 'flex',
    gap: '12px',
    marginTop: '20px'
  },
  nextBtn: {
    flex: 1,
    background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
    color: 'white',
    border: 'none',
    padding: '14px',
    borderRadius: '25px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(124,58,237,0.4)'
  },
  homeActionBtn: {
    flex: 1,
    background: 'white',
    border: '1.5px solid #E5E7EB',
    borderRadius: '25px',
    padding: '14px',
    fontSize: '16px',
    fontWeight: '500',
    color: '#6B7280',
    cursor: 'pointer'
  }
};