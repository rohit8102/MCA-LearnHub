import { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  Check,
  CheckCircle2,
  Copy,
  RefreshCw,
  Terminal,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DEVELOPMENT_PHASES } from '../data/syllabusMeta';
import { fetchHealthStatus } from '../services/api';

const SETUP_COMMANDS = [
  {
    id: 'install',
    label: '1. Install all dependencies',
    labelHi: '1. सभी डिपेंडेंसी इंस्टॉल करें',
    code: 'cd mca-learnhub && npm run install:all',
  },
  {
    id: 'server',
    label: '2. Start Express backend (port 5000)',
    labelHi: '2. Express बैकएंड शुरू करें (पोर्ट 5000)',
    code: 'npm run dev:server',
  },
  {
    id: 'client',
    label: '3. Start Vite React frontend (port 5173)',
    labelHi: '3. Vite React फ्रंटएंड शुरू करें (पोर्ट 5173)',
    code: 'npm run dev:client',
  },
];

export default function SetupStatusPage() {
  const { t } = useLanguage();
  const [health, setHealth] = useState({ state: 'loading', data: null, error: null });
  const [copiedId, setCopiedId] = useState(null);

  const checkBackend = useCallback(async () => {
    setHealth({ state: 'loading', data: null, error: null });
    try {
      const data = await fetchHealthStatus();
      setHealth({ state: 'online', data, error: null });
    } catch (err) {
      setHealth({
        state: 'offline',
        data: null,
        error: err.message || 'Backend server is not reachable.',
      });
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchHealthStatus()
      .then((data) => {
        if (active) setHealth({ state: 'online', data, error: null });
      })
      .catch((err) => {
        if (active) {
          setHealth({
            state: 'offline',
            data: null,
            error: err.message || 'Backend server is not reachable.',
          });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard access restrictions
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">
          {t('Project Setup, API Health & Roadmap', 'प्रोजेक्ट सेटअप, API स्थिति और रोडमैप')}
        </h1>
        <p>
          {t(
            'Live API diagnostics, setup commands, and completion status across all 10 build phases.',
            'लाइव API स्थिति, सेटअप कमांड और सभी 10 चरणों की पूर्ण स्थिति।'
          )}
        </p>
      </div>

      <section className="panel" style={{ marginBottom: '1.5rem' }}>
        <div className="health-panel-header">
          <h2 className="health-panel-title">
            <Activity size={18} />
            {t('Backend API Health', 'बैकएंड API स्थिति')}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            {health.state === 'online' && (
              <span className="tag tag-success" id="api-status-badge">
                {t('Online', 'ऑनलाइन')}
              </span>
            )}
            {health.state === 'loading' && (
              <span className="tag tag-blue" id="api-status-badge">
                {t('Checking...', 'जाँच हो रही है...')}
              </span>
            )}
            {health.state === 'offline' && (
              <span className="tag tag-warning" id="api-status-badge">
                {t('Offline', 'ऑफलाइन')}
              </span>
            )}
            <button
              type="button"
              className="btn-icon"
              onClick={checkBackend}
              id="recheck-api-btn"
            >
              <RefreshCw size={14} />
              <span>{t('Recheck', 'पुनः जाँचें')}</span>
            </button>
          </div>
        </div>

        {health.state === 'online' && health.data ? (
          <div className="health-grid health-grid-4">
            <div className="health-item">
              <span className="health-label">Service</span>
              <span className="health-value">{health.data.service}</span>
            </div>
            <div className="health-item">
              <span className="health-label">Node.js</span>
              <span className="health-value">{health.data.nodeVersion}</span>
            </div>
            <div className="health-item">
              <span className="health-label">Database</span>
              <span className="health-value">{health.data.database}</span>
            </div>
            <div className="health-item">
              <span className="health-label">Uptime</span>
              <span className="health-value">{health.data.uptimeSeconds}s</span>
            </div>
          </div>
        ) : (
          <p style={{ fontSize: '0.9rem' }}>
            {health.state === 'offline'
              ? t(
                  'Express server is not running. Start it with "npm run dev:server" on port 5000.',
                  'Express सर्वर अभी चालू नहीं है। पोर्ट 5000 पर "npm run dev:server" चलाएँ।'
                )
              : t('Contacting /api/health via Vite proxy...', 'Vite प्रॉक्सी के जरिए /api/health से संपर्क हो रहा है...')}
          </p>
        )}
      </section>

      <section className="split-section">
        <div className="panel">
          <h2 className="section-heading">
            {t('10-Phase Development Roadmap', '10-फेज़ डेवलपमेंट रोडमैप')}
          </h2>
          <p className="section-subheading">
            {t(
              'All 10 development phases complete & verified (v1.0).',
              'सभी 10 विकास चरण पूर्ण और सत्यापित (v1.0)।'
            )}
          </p>
          <ul className="roadmap-list">
            {DEVELOPMENT_PHASES.map((phase) => (
              <li
                key={phase.id}
                className={`roadmap-item ${phase.status === 'active' ? 'is-active' : ''}`}
              >
                <span className="roadmap-left">
                  <span className="roadmap-num">
                    {phase.status === 'done' ? (
                      <CheckCircle2 size={15} style={{ color: 'var(--status-success)' }} />
                    ) : (
                      `P${String(phase.id).padStart(2, '0')}`
                    )}
                  </span>
                  <span className="roadmap-title">{t(phase.title, phase.titleHi)}</span>
                </span>
                <span
                  className={`tag ${
                    phase.status === 'done'
                      ? 'tag-success'
                      : phase.status === 'active'
                      ? 'tag-blue'
                      : 'tag-teal'
                  }`}
                >
                  {phase.status === 'done'
                    ? t('Done', 'पूर्ण')
                    : phase.status === 'active'
                    ? t('Current', 'वर्तमान')
                    : t('Planned', 'आगामी')}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <h2 className="section-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Terminal size={18} />
            {t('Quick Start Commands', 'क्विक स्टार्ट कमांड')}
          </h2>
          <p className="section-subheading">
            {t(
              'Run these commands from the project folder in separate terminals.',
              'अलग-अलग टर्मिनल में प्रोजेक्ट फोल्डर से ये कमांड चलाएँ।'
            )}
          </p>

          <div className="command-stack">
            {SETUP_COMMANDS.map((cmd) => (
              <div key={cmd.id}>
                <div className="command-label">
                  <span>{t(cmd.label, cmd.labelHi)}</span>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => handleCopy(cmd.id, cmd.code)}
                  >
                    {copiedId === cmd.id ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedId === cmd.id ? t('Copied', 'कॉपी हुआ') : t('Copy', 'कॉपी')}</span>
                  </button>
                </div>
                <pre className="code-block">
                  <code>{cmd.code}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
