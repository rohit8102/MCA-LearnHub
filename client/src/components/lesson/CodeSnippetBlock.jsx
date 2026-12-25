import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Check, Copy, Play, Terminal } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Displays problem statement, complete source code with Copy & Try-in-Playground
 * buttons, line-by-line explanation, execution instructions, sample input,
 * verified expected output, and common mistakes.
 */
export default function CodeSnippetBlock({ practical, courseCode, lessonTitle }) {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const canRunInPlayground =
    practical.language === 'python' || practical.language === 'javascript';

  const handleOpenPlayground = () => {
    navigate('/code-lab', {
      state: {
        starter: {
          courseCode,
          title: lessonTitle || practical.problem,
          language: practical.language,
          problem: practical.problem,
          problemHi: practical.problemHi,
          code: practical.code,
          lineByLine: practical.lineByLine,
          runCommand: practical.runCommand,
          sampleInput: practical.sampleInput === 'No user input required' ? '' : practical.sampleInput,
          expectedOutput: practical.expectedOutput,
          outputNote: practical.outputNote,
          commonErrors: practical.commonErrors,
        },
      },
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(practical.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked in some non-HTTPS contexts
    }
  };

  return (
    <div className="practical-block">
      <div className="practical-problem-box">
        <strong>{t('Problem Statement:', 'समस्या विवरण:')}</strong>{' '}
        <span>{t(practical.problem, practical.problemHi)}</span>
      </div>

      {/* Source Code Card */}
      <div className="code-card">
        <div className="code-card-header">
          <span className="code-lang-badge">{practical.language || 'code'}</span>
          <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
            {canRunInPlayground && (
              <button
                type="button"
                className="copy-btn"
                onClick={handleOpenPlayground}
                id="try-in-playground-btn"
              >
                <Play size={12} />
                <span>{t('Try in Playground', 'प्लेग्राउंड में चलाएँ')}</span>
              </button>
            )}
            <button type="button" className="copy-btn" onClick={handleCopy} id="copy-lesson-code-btn">
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? t('Copied', 'कॉपी हुआ') : t('Copy Code', 'कोड कॉपी करें')}</span>
            </button>
          </div>
        </div>
        <pre className="code-block" style={{ borderRadius: '0 0 var(--radius-md) var(--radius-md)' }}>
          <code>{practical.code}</code>
        </pre>
      </div>

      {/* Line-by-line Explanation */}
      {practical.lineByLine?.length > 0 && (
        <div className="practical-sub-box">
          <h4>{t('Line-by-Line Explanation', 'लाइन-दर-लाइन व्याख्या')}</h4>
          <ul>
            {practical.lineByLine.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
      )}

      {/* How to Execute & Sample Input */}
      <div className="practical-io-grid">
        <div className="practical-sub-box">
          <h4>
            <Terminal size={14} /> {t('How to Run', 'कैसे चलाएँ')}
          </h4>
          <code className="inline-cmd">{practical.runCommand}</code>
        </div>
        <div className="practical-sub-box">
          <h4>
            <Play size={14} /> {t('Sample Input', 'सैंपल इनपुट')}
          </h4>
          <pre className="mini-io-pre">{practical.sampleInput}</pre>
        </div>
      </div>

      {/* Expected Output */}
      <div className="output-card">
        <div className="output-card-header">
          <span>{t('Expected Output', 'अपेक्षित आउटपुट')}</span>
          <span className="tag tag-success">{t('Verified', 'सत्यापित')}</span>
        </div>
        <pre className="output-pre">{practical.expectedOutput}</pre>
        {practical.outputNote && <p className="output-note">{practical.outputNote}</p>}
      </div>

      {/* Common Errors */}
      {practical.commonErrors?.length > 0 && (
        <div className="practical-errors-box">
          <h4>
            <AlertTriangle size={15} /> {t('Common Errors & Solutions', 'सामान्य त्रुटियाँ और समाधान')}
          </h4>
          <ul>
            {practical.commonErrors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
