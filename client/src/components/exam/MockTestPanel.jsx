import { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, Clock, Play, RotateCcw, XCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useLearning } from '../../context/LearningContext';
import { EXAM_MCQS } from '../../data/quizzes/examBank';

const SUBJECT_FILTERS = ['ALL', 'MC201', 'MC202', 'MC203', 'MC204B', 'MC204C', 'MC206'];

function formatTimer(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function MockTestPanel() {
  const { t } = useLanguage();
  const { saveQuizResult } = useLearning();

  const [subjectFilter, setSubjectFilter] = useState('ALL');
  const [phase, setPhase] = useState('setup'); // setup | active | review
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [lastScore, setLastScore] = useState(null);

  const questions = useMemo(() => {
    if (subjectFilter === 'ALL') return EXAM_MCQS;
    return EXAM_MCQS.filter((q) => q.courseCode === subjectFilter);
  }, [subjectFilter]);

  const finishTest = (currentAnswers = answers, currentQuestions = questions) => {
    let correct = 0;
    currentQuestions.forEach((q) => {
      if (currentAnswers[q.id] === q.answer) correct += 1;
    });
    const total = currentQuestions.length;
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

    setLastScore({ correct, total, percent, subject: subjectFilter });
    saveQuizResult({
      subject: subjectFilter === 'ALL' ? 'Full Sem II Mock' : subjectFilter,
      correct,
      total,
      percent,
    });
    setPhase('review');
  };

  useEffect(() => {
    if (phase !== 'active') return undefined;
    if (timeLeft <= 0) return undefined;

    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [phase, timeLeft]);

  const startTest = () => {
    setAnswers({});
    setLastScore(null);
    setTimeLeft(Math.max(questions.length * 45, 120));
    setPhase('active');
  };

  if (phase === 'setup') {
    return (
      <section className="panel">
        <h2 className="section-heading">
          {t('Timed Mock Test & MCQ Practice', 'समयबद्ध मॉक टेस्ट और MCQ अभ्यास')}
        </h2>
        <p className="section-subheading">
          {t(
            'Choose a subject filter and start an instant-graded mock test. Scores save automatically to your Quiz History.',
            'एक विषय चुनें और तुरंत मूल्यांकन वाला मॉक टेस्ट शुरू करें। आपका स्कोर स्वतः क्विज़ हिस्ट्री में सहेजा जाएगा।'
          )}
        </p>

        <div className="filter-tabs" style={{ marginBottom: '1rem' }}>
          {SUBJECT_FILTERS.map((code) => (
            <button
              key={code}
              type="button"
              className={`filter-tab ${subjectFilter === code ? 'active' : ''}`}
              onClick={() => setSubjectFilter(code)}
            >
              {code === 'ALL' ? t('All Subjects', 'सभी विषय') : code}
            </button>
          ))}
        </div>

        <div className="mock-setup-box">
          <div>
            <strong>{questions.length}</strong> {t('MCQs selected', 'चुने गए MCQ')} ·{' '}
            <Clock size={14} style={{ verticalAlign: '-2px' }} />{' '}
            {Math.ceil(Math.max(questions.length * 45, 120) / 60)} {t('min timer', 'मिनट टाइमर')}
          </div>
          <button
            type="button"
            id="start-mock-test-btn"
            className="btn btn-primary"
            onClick={startTest}
            disabled={questions.length === 0}
          >
            <Play size={15} />
            <span>{t('Start Mock Test', 'मॉक टेस्ट शुरू करें')}</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="dashboard-primary-stack">
      {/* Test Header / Score Banner */}
      <section className="panel mock-status-bar">
        <div className="mock-status-left">
          <span className="course-code-pill">{subjectFilter === 'ALL' ? 'SEM II MOCK' : subjectFilter}</span>
          {phase === 'active' ? (
            <span>
              {Object.keys(answers).length} / {questions.length} {t('answered', 'उत्तर दिए गए')}
            </span>
          ) : (
            <span className="mock-score-inline">
              <Award size={16} />
              <strong>
                {lastScore.correct} / {lastScore.total} ({lastScore.percent}%)
              </strong>
              <span className={`tag ${lastScore.percent >= 75 ? 'tag-success' : lastScore.percent >= 40 ? 'tag-blue' : 'tag-warning'}`}>
                {lastScore.percent >= 75
                  ? t('Distinction', 'उत्कृष्ट')
                  : lastScore.percent >= 40
                  ? t('Pass', 'उत्तीर्ण')
                  : t('Revise Again', 'पुनः अभ्यास करें')}
              </span>
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          {phase === 'active' ? (
            <>
              <span className={`tag ${timeLeft <= 60 ? 'tag-error' : 'tag-teal'}`} id="mock-timer-badge">
                <Clock size={13} /> {formatTimer(timeLeft)}
              </span>
              <button
                type="button"
                id="submit-mock-test-btn"
                className="btn btn-primary"
                onClick={() => finishTest()}
              >
                {t('Submit Test', 'टेस्ट सबमिट करें')}
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setPhase('setup')}
            >
              <RotateCcw size={14} /> {t('Take Another Test', 'नया टेस्ट दें')}
            </button>
          )}
        </div>
      </section>

      {/* Questions List */}
      <div className="mcq-list">
        {questions.map((mcq, idx) => {
          const picked = answers[mcq.id];
          const isReview = phase === 'review';
          const isCorrect = picked === mcq.answer;

          return (
            <article key={mcq.id} className="panel" style={{ padding: '1.15rem 1.35rem' }}>
              <div className="lesson-header-badges" style={{ marginBottom: '0.5rem' }}>
                <span className="course-code-pill">{mcq.courseCode}</span>
                <span className="tag tag-blue">{mcq.unit}</span>
                <span className={`tag ${mcq.source === 'syllabus' ? 'tag-teal' : 'tag-warning'}`}>
                  {mcq.source === 'syllabus' ? t('Syllabus', 'सिलेबस') : t('Extra Practice', 'अतिरिक्त अभ्यास')}
                </span>
              </div>

              <p className="mcq-question">
                <span className="mcq-num">Q{idx + 1}.</span> {mcq.question}
              </p>

              <div className="mcq-options">
                {mcq.options.map((opt, oIdx) => {
                  let cls = '';
                  if (isReview) {
                    if (oIdx === mcq.answer) cls = 'is-correct';
                    else if (oIdx === picked) cls = 'is-wrong';
                  } else if (oIdx === picked) {
                    cls = 'is-selected';
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      className={`mcq-option-btn ${cls}`}
                      onClick={() => {
                        if (isReview) return;
                        setAnswers((prev) => ({ ...prev, [mcq.id]: oIdx }));
                      }}
                    >
                      <span className="mcq-letter">{String.fromCharCode(65 + oIdx)}</span>
                      <span style={{ flex: 1 }}>{opt}</span>
                      {isReview && oIdx === mcq.answer && <CheckCircle2 size={16} />}
                      {isReview && oIdx === picked && oIdx !== mcq.answer && <XCircle size={16} />}
                    </button>
                  );
                })}
              </div>

              {isReview && (
                <p className={`mcq-explanation ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
                  <strong>{isCorrect ? t('Correct! ', 'सही! ') : t('Review: ', 'व्याख्या: ')}</strong>
                  {mcq.explanation}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
