import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Lightbulb,
  Play,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useLearning } from '../context/LearningContext';
import { getDetailedSyllabus } from '../data/syllabusIndex';
import { getLabGuide, hasLabSolution } from '../data/labs/labSolutions';
import IoTSimulator from '../components/lab/IoTSimulator';

export default function LabWorkbenchPage() {
  const { code = 'MC207', num = '1' } = useParams();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { completedAssignments, toggleAssignmentCompletion, getLabAssignmentCount } = useLearning();
  const [copied, setCopied] = useState(false);

  const lab = getDetailedSyllabus(code);
  if (!lab || !Array.isArray(lab.assignments)) {
    return <Navigate to="/labs" replace />;
  }

  const assignmentNumber = Number(num);
  const activeAssignment =
    lab.assignments.find((a) => a.number === assignmentNumber) || lab.assignments[0];
  const guide = getLabGuide(lab.code, activeAssignment);
  const key = `${lab.code}:${activeAssignment.number}`;
  const isDone = Boolean(completedAssignments[key]);
  const doneCount = getLabAssignmentCount(lab.code);
  const pct = Math.round((doneCount / lab.assignments.length) * 100);
  const canRun = guide.code && (guide.language === 'python' || guide.language === 'javascript');

  const handleCopy = async () => {
    if (!guide.code) return;
    try {
      await navigator.clipboard.writeText(guide.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const handleOpenPlayground = () => {
    navigate('/code-lab', {
      state: {
        starter: {
          courseCode: lab.code,
          title: `${lab.code} #${activeAssignment.number}: ${activeAssignment.title}`,
          language: guide.language,
          problem: activeAssignment.statement,
          code: guide.code,
          runCommand: guide.runCommand,
          sampleInput: guide.sampleInput || '',
          expectedOutput: guide.expectedOutput,
          outputNote: guide.explanation,
          commonErrors: [guide.vivaTip],
        },
      },
    });
  };

  return (
    <div className="page-container">
      <div className="lab-wb-topbar">
        <Link to="/labs" className="btn btn-secondary">
          <ArrowLeft size={15} />
          <span>{t('Back to Practical Labs', 'प्रैक्टिकल लैब पर वापस जाएँ')}</span>
        </Link>
        <div className="lab-wb-progress-pill">
          <span className="course-code-pill">{lab.code}</span>
          <span>
            {doneCount}/{lab.assignments.length} ({pct}%)
          </span>
        </div>
      </div>

      {/* Show interactive browser hardware simulator on MC208 */}
      {lab.code === 'MC208' && <IoTSimulator />}

      <div className="lab-workbench-grid">
        {/* Left: All 15 Official Assignments */}
        <aside className="lab-assign-sidebar panel" aria-label="Lab practical assignments">
          <h2 className="section-heading" style={{ fontSize: '0.98rem', marginBottom: '0.25rem' }}>
            {lab.title}
          </h2>
          <p className="section-subheading" style={{ fontSize: '0.78rem', marginBottom: '0.75rem' }}>
            {t('15 Official AKU Assignments', '15 आधिकारिक AKU असाइनमेंट')}
          </p>
          <ul className="lab-assign-list">
            {lab.assignments.map((item) => {
              const itemDone = Boolean(completedAssignments[`${lab.code}:${item.number}`]);
              const isActive = item.number === activeAssignment.number;
              const isSolved = hasLabSolution(lab.code, item.number);
              return (
                <li key={item.number}>
                  <Link
                    to={`/labs/${lab.code}/${item.number}`}
                    className={`lab-assign-link ${isActive ? 'active' : ''} ${itemDone ? 'is-done' : ''}`}
                  >
                    {itemDone ? (
                      <CheckCircle2 size={15} className="goal-icon-done" />
                    ) : (
                      <Circle size={15} className="goal-icon-pending" />
                    )}
                    <span className="lab-assign-num">#{String(item.number).padStart(2, '0')}</span>
                    <span className="lab-assign-name">{item.title}</span>
                    {isSolved && <Sparkles size={12} className="full-lesson-spark" title="Solved code ready" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Right: Active Assignment Workbench */}
        <section className="lab-main-stack">
          <div className="panel">
            <div className="lab-active-head">
              <div className="lesson-header-badges">
                <span className="course-code-pill">{lab.code}</span>
                <span className="tag tag-teal">Assignment #{String(activeAssignment.number).padStart(2, '0')}</span>
                {guide.isSolved ? (
                  <span className="tag tag-success">
                    <Sparkles size={12} /> {t('Solved Code Ready', 'हल सहित कोड')}
                  </span>
                ) : (
                  <span className="tag tag-warning">{t('Guided Workbook', 'मार्गदर्शित वर्कबुक')}</span>
                )}
              </div>

              <button
                type="button"
                id="mark-lab-done-btn"
                className={`btn ${isDone ? 'btn-secondary' : 'btn-primary'}`}
                onClick={() => toggleAssignmentCompletion(lab.code, activeAssignment.number, activeAssignment.title)}
              >
                {isDone ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                <span>{isDone ? t('Completed (Undo)', 'पूर्ण (पूर्ववत)') : t('Mark Completed', 'पूर्ण चिह्नित करें')}</span>
              </button>
            </div>

            <h1 className="lab-active-title">{activeAssignment.title}</h1>
            <p className="lab-official-stmt">
              <strong>{t('Official Syllabus Statement:', 'आधिकारिक सिलेबस विवरण:')}</strong>{' '}
              {activeAssignment.statement}
            </p>

            <div className="lab-meta-box">
              <span><Wrench size={14} /> <strong>{t('Tools:', 'उपकरण:')}</strong> {guide.tools}</span>
              <span><Terminal size={14} /> <strong>{t('Run:', 'रन:')}</strong> <code>{guide.runCommand}</code></span>
            </div>

            {guide.code && (
              <div className="code-card" style={{ marginTop: '1rem' }}>
                <div className="code-card-header">
                  <span className="code-lang-badge">{guide.language}</span>
                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    {canRun && (
                      <button
                        type="button"
                        className="copy-btn"
                        onClick={handleOpenPlayground}
                        id="lab-try-playground-btn"
                      >
                        <Play size={12} />
                        <span>{t('Try in Playground', 'प्लेग्राउंड में चलाएँ')}</span>
                      </button>
                    )}
                    <button type="button" className="copy-btn" onClick={handleCopy}>
                      {copied ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copied ? t('Copied', 'कॉपी हुआ') : t('Copy Code', 'कॉपी')}</span>
                    </button>
                  </div>
                </div>
                <pre className="code-block" style={{ borderRadius: '0 0 var(--radius-md) var(--radius-md)' }}>
                  <code>{guide.code}</code>
                </pre>
              </div>
            )}

            {guide.expectedOutput && (
              <div className="output-card" style={{ marginTop: '1rem' }}>
                <div className="output-card-header">
                  <span>{t('Expected Output / Result', 'अपेक्षित आउटपुट / परिणाम')}</span>
                  {guide.isSolved && (guide.language === 'python' || guide.language === 'javascript') && (
                    <span className="tag tag-success">{t('Verified', 'सत्यापित')}</span>
                  )}
                </div>
                <pre className="output-pre">{guide.expectedOutput}</pre>
                {guide.explanation && <p className="output-note">{guide.explanation}</p>}
              </div>
            )}
          </div>

          <div className="codelab-details-grid">
            <div className="panel">
              <h3 className="codelab-card-heading">{t('Lab Execution Procedure', 'लैब निष्पादन प्रक्रिया')}</h3>
              <ol className="numbered-syllabus-list">
                {guide.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="panel">
              <h3 className="codelab-card-heading" style={{ color: 'var(--accent-teal)' }}>
                <Lightbulb size={16} /> {t('Viva & Exam Checkpoint', 'वाइवा व परीक्षा प्रश्न')}
              </h3>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.6 }}>{guide.vivaTip}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
