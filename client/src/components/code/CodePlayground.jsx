import { useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Play,
  RotateCcw,
  Terminal,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { executeCode } from '../../services/api';

/**
 * Interactive Code Editor & Real Execution Output Console.
 * Sends Python 3 / JavaScript snippets to POST /api/code/run for genuine execution.
 */
export default function CodePlayground({
  initialLanguage = 'python',
  initialCode = '',
  initialStdin = '',
  expectedOutput = '',
  onResult,
}) {
  const { t } = useLanguage();
  const [language, setLanguage] = useState(initialLanguage);
  const [code, setCode] = useState(initialCode);
  const [stdin, setStdin] = useState(initialStdin);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState(null);
  const [requestError, setRequestError] = useState(null);

  const gutterRef = useRef(null);
  const textareaRef = useRef(null);

  const lineCount = Math.max(code.split('\n').length, 6);
  const lines = Array.from({ length: lineCount }, (_, i) => i + 1);

  const syncScroll = () => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleRun = async () => {
    if (running || !code.trim()) return;
    setRunning(true);
    setRequestError(null);
    try {
      const data = await executeCode({ language, code, stdin });
      setResult(data);
      if (onResult) onResult(data);
    } catch (err) {
      setResult(null);
      setRequestError(
        err.message ||
          'Unable to reach backend execution API. Confirm Express server is running on port 5000.'
      );
    } finally {
      setRunning(false);
    }
  };

  const handleKeyDown = (event) => {
    // Tab inserts 4 spaces for Python-friendly editing
    if (event.key === 'Tab') {
      event.preventDefault();
      const target = event.target;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const nextCode = `${code.slice(0, start)}    ${code.slice(end)}`;
      setCode(nextCode);
      requestAnimationFrame(() => {
        target.selectionStart = start + 4;
        target.selectionEnd = start + 4;
      });
    }

    // Ctrl+Enter / Cmd+Enter runs code
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      handleRun();
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const handleReset = () => {
    setLanguage(initialLanguage);
    setCode(initialCode);
    setStdin(initialStdin);
    setResult(null);
    setRequestError(null);
  };

  const normalizedActual = (result?.stdout || '').trim();
  const normalizedExpected = (expectedOutput || '').trim();
  const hasExpectedCheck = Boolean(result && !result.stderr && !result.timedOut && normalizedExpected);
  const matchesExpected = hasExpectedCheck && normalizedActual === normalizedExpected;

  return (
    <div className="playground-shell">
      {/* Toolbar */}
      <div className="playground-toolbar">
        <div className="playground-toolbar-left">
          <Terminal size={16} />
          <select
            id="playground-language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Select programming language"
          >
            <option value="python">Python 3</option>
            <option value="javascript">JavaScript (Node.js)</option>
          </select>
          <span className="playground-hint desktop-only">Ctrl + Enter to run</span>
        </div>

        <div className="playground-toolbar-right">
          <button type="button" className="btn-icon" onClick={handleCopy} title="Copy code">
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? t('Copied', 'कॉपी हुआ') : t('Copy', 'कॉपी')}</span>
          </button>
          <button type="button" className="btn-icon" onClick={handleReset} title="Reset starter code">
            <RotateCcw size={14} />
            <span>{t('Reset', 'रीसेट')}</span>
          </button>
          <button
            type="button"
            id="run-code-btn"
            className="btn btn-primary playground-run-btn"
            onClick={handleRun}
            disabled={running}
          >
            {running ? <Loader2 size={15} className="spin" /> : <Play size={15} />}
            <span>{running ? t('Running...', 'चल रहा है...') : t('Run Code', 'कोड चलाएँ')}</span>
          </button>
        </div>
      </div>

      {/* Line-numbered Code Editor */}
      <div className="playground-editor-wrap">
        <div className="playground-gutter" ref={gutterRef} aria-hidden="true">
          {lines.map((num) => (
            <div key={num}>{num}</div>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          id="code-editor-textarea"
          className="playground-textarea"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onScroll={syncScroll}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          aria-label="Interactive source code editor"
        />
      </div>

      {/* Stdin & Real Output Console */}
      <div className="playground-io-grid">
        <div className="playground-stdin-panel">
          <label htmlFor="playground-stdin-input" className="playground-panel-label">
            {t('Program Input (stdin)', 'प्रोग्राम इनपुट (stdin)')}
          </label>
          <textarea
            id="playground-stdin-input"
            className="playground-stdin-textarea"
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            placeholder={t('Enter input lines (for Python input())...', 'इनपुट लाइन लिखें...')}
            rows={4}
            spellCheck={false}
          />
        </div>

        <div className="playground-output-panel">
          <div className="playground-output-head">
            <span className="playground-panel-label">
              {t('Execution Console', 'एक्ज़ीक्यूशन कंसोल')}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              {result && (
                <span className={`tag ${result.exitCode === 0 && !result.timedOut ? 'tag-success' : 'tag-error'}`}>
                  {result.timedOut
                    ? t('Timed Out', 'टाइम आउट')
                    : `Exit ${result.exitCode} · ${result.durationMs}ms`}
                </span>
              )}
              {(result || requestError) && (
                <button
                  type="button"
                  className="search-clear-btn"
                  style={{ position: 'static' }}
                  onClick={() => {
                    setResult(null);
                    setRequestError(null);
                  }}
                  title="Clear console"
                  aria-label="Clear console output"
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          </div>

          <div className="playground-console-body" id="execution-console-output">
            {!result && !requestError && !running && (
              <p className="console-placeholder">
                {t(
                  'Click "Run Code" to execute this program on the real Python 3 / Node.js runtime.',
                  'इस प्रोग्राम को वास्तविक Python 3 / Node.js रनटाइम पर चलाने के लिए "कोड चलाएँ" दबाएँ।'
                )}
              </p>
            )}

            {running && (
              <p className="console-placeholder">
                {t('Executing on server runtime...', 'सर्वर रनटाइम पर चल रहा है...')}
              </p>
            )}

            {requestError && <pre className="console-stderr">{requestError}</pre>}

            {result && (
              <>
                {result.stdout && <pre className="console-stdout">{result.stdout}</pre>}
                {result.stderr && <pre className="console-stderr">{result.stderr}</pre>}
                {!result.stdout && !result.stderr && !result.timedOut && (
                  <p className="console-placeholder">
                    {t('(Program finished with no output)', '(प्रोग्राम बिना किसी आउटपुट के समाप्त हुआ)')}
                  </p>
                )}
                {result.timedOut && (
                  <pre className="console-stderr">
                    Execution exceeded the 4-second timeout limit and was stopped.
                  </pre>
                )}
                {result.truncated && (
                  <p className="console-note">Output was truncated at 64 KB.</p>
                )}
                <div className="console-meta-foot">
                  <span>{t('Runtime:', 'रनटाइम:')} {result.runtime}</span>
                  {hasExpectedCheck && (
                    <span className={`match-badge ${matchesExpected ? 'is-match' : 'is-diff'}`}>
                      {matchesExpected ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                      {matchesExpected
                        ? t('Matches Expected Output', 'अपेक्षित आउटपुट से मेल खाता है')
                        : t('Differs from Expected', 'अपेक्षित से भिन्न')}
                    </span>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
