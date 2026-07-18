import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function QuestionPage() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const location = useLocation();
  const navigate = useNavigate();

  const { topic, difficulty } = location.state || {};

  useEffect(() => {
    if (!topic || !difficulty) {
      navigate('/');
      return;
    }
    fetchQuestion();
  }, []);

  const fetchQuestion = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await API.post('/gemini/question', { topic, difficulty });
      setQuestion(res.data.question);
    } catch (err) {
      setError('Failed to generate question. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!answer.trim()) {
      alert('Please write an answer first!');
      return;
    }
    setSubmitting(true);
    try {
      const res = await API.post('/gemini/evaluate', {
        topic,
        difficulty,
        question,
        userAnswer: answer
      });
      navigate('/results', {
        state: {
          topic,
          difficulty,
          question,
          userAnswer: answer,
          score: res.data.score,
          feedback: res.data.feedback,
          modelAnswer: res.data.modelAnswer
        }
      });
    } catch (err) {
      alert('Failed to evaluate answer. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const topicColors = {
    'OOP': '#7C3AED',
    'DSA': '#0284C7',
    'Operating Systems': '#DB2777',
    'DBMS': '#059669'
  };

  const diffColors = {
    Easy: { bg: '#D1FAE5', color: '#065F46' },
    Medium: { bg: '#FEF3C7', color: '#92400E' },
    Hard: { bg: '#FEE2E2', color: '#991B1B' }
  };

  const topicColor = topicColors[topic] || '#7C3AED';
  const diffColor = diffColors[difficulty] || diffColors.Medium;

  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.nav}>
        <span style={styles.logo}>AI Interview Prep ✨</span>
        <button style={styles.backBtn} onClick={() => navigate('/')}>
          ← Back
        </button>
      </nav>

      <div style={styles.container}>
        {/* Badges */}
        <div style={styles.badgeRow}>
          <span style={{ ...styles.badge, background: `${topicColor}20`, color: topicColor }}>
            {topic}
          </span>
          <span style={{ ...styles.badge, background: diffColor.bg, color: diffColor.color }}>
            {difficulty}
          </span>
        </div>

        {/* Question Card */}
        <div style={styles.questionCard}>
          <p style={styles.questionLabel}>📋 Your Question</p>
          {loading ? (
            <div style={styles.loadingBox}>
              <div style={styles.spinner}></div>
              <p style={styles.loadingText}>Generating your question...</p>
            </div>
          ) : error ? (
            <div style={styles.errorBox}>
              <p style={{ color: '#991B1B', margin: '0 0 12px' }}>{error}</p>
              <button onClick={fetchQuestion} style={styles.retryBtn}>Try again</button>
            </div>
          ) : (
            <p style={styles.questionText}>{question}</p>
          )}
        </div>

        {/* Answer Box */}
        {!loading && !error && (
          <>
            <div style={styles.answerCard}>
              <p style={styles.answerLabel}>✏️ Your Answer</p>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here... Be as detailed as you can!"
                style={styles.textarea}
              />
              <p style={styles.charCount}>{answer.length} characters</p>
            </div>

            <div style={styles.actionRow}>
              <button
                onClick={fetchQuestion}
                style={styles.skipBtn}
              >
                🔄 New question
              </button>
              <button
                onClick={handleSubmit}
                style={styles.submitBtn}
                disabled={submitting}
              >
                {submitting ? '⏳ Evaluating...' : 'Submit answer →'}
              </button>
            </div>
          </>
        )}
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
  backBtn: {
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
    padding: '2rem 1.5rem'
  },
  badgeRow: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px'
  },
  badge: {
    padding: '6px 16px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600'
  },
  questionCard: {
    background: 'white',
    borderRadius: '20px',
    padding: '28px',
    marginBottom: '16px',
    boxShadow: '0 4px 20px rgba(124,58,237,0.1)'
  },
  questionLabel: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#9CA3AF',
    margin: '0 0 14px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  questionText: {
    fontSize: '18px',
    color: '#1a1a2e',
    lineHeight: '1.7',
    margin: '0'
  },
  loadingBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '2rem 0'
  },
  spinner: {
    width: '36px',
    height: '36px',
    border: '3px solid #EDE9FE',
    borderTop: '3px solid #7C3AED',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
    marginBottom: '12px'
  },
  loadingText: {
    color: '#7C3AED',
    fontWeight: '500',
    margin: '0'
  },
  errorBox: {
    textAlign: 'center',
    padding: '1rem 0'
  },
  retryBtn: {
    background: '#FEE2E2',
    color: '#991B1B',
    border: 'none',
    padding: '8px 20px',
    borderRadius: '20px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  answerCard: {
    background: 'white',
    borderRadius: '20px',
    padding: '28px',
    marginBottom: '16px',
    boxShadow: '0 4px 20px rgba(124,58,237,0.1)'
  },
  answerLabel: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#9CA3AF',
    margin: '0 0 14px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  textarea: {
    width: '100%',
    minHeight: '160px',
    border: '1.5px solid #E5E7EB',
    borderRadius: '12px',
    padding: '14px',
    fontSize: '15px',
    lineHeight: '1.6',
    fontFamily: 'inherit',
    resize: 'vertical',
    outline: 'none',
    color: '#1a1a2e',
    boxSizing: 'border-box'
  },
  charCount: {
    fontSize: '12px',
    color: '#9CA3AF',
    margin: '8px 0 0',
    textAlign: 'right'
  },
  actionRow: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'space-between'
  },
  skipBtn: {
    background: 'white',
    border: '1.5px solid #E5E7EB',
    borderRadius: '25px',
    padding: '12px 24px',
    fontSize: '15px',
    fontWeight: '500',
    color: '#6B7280',
    cursor: 'pointer'
  },
  submitBtn: {
    background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
    color: 'white',
    border: 'none',
    padding: '12px 32px',
    borderRadius: '25px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(124,58,237,0.4)'
  }
};