import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  Download,
  FileText,
  Pencil,
  Plus,
  Printer,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useLearning } from '../context/LearningContext';
import { CHEAT_SHEETS } from '../data/cheatSheets';

const COURSE_OPTIONS = [
  'MC201', 'MC202', 'MC203', 'MC204A', 'MC204B', 'MC204C', 'MC204D',
  'MC205A', 'MC205B', 'MC205C', 'MC205D', 'MC206', 'MC207', 'MC208', 'MC209',
];

function downloadMarkdownFile(filename, content) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function NotesPage() {
  const { t } = useLanguage();
  const { bookmarks, toggleBookmark, notes, saveNote, deleteNote } = useLearning();

  const [activeTab, setActiveTab] = useState('notes'); // notes | bookmarks | sheets
  const [editingId, setEditingId] = useState(null);
  const [courseCode, setCourseCode] = useState('MC201');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [filterCode, setFilterCode] = useState('ALL');

  const handleSave = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    saveNote({ id: editingId, courseCode, title, body });
    setEditingId(null);
    setTitle('');
    setBody('');
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setCourseCode(note.courseCode);
    setTitle(note.title);
    setBody(note.body);
    setActiveTab('notes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExportAllNotes = () => {
    const md = notes
      .map((n) => `## [${n.courseCode}] ${n.title}\n_Updated: ${new Date(n.updatedAt).toLocaleString()}_\n\n${n.body}\n`)
      .join('\n---\n\n');
    downloadMarkdownFile('mca-learnhub-notes.md', `# MCA LearnHub – Personal Study Notes\n\n${md}`);
  };

  const handleExportCheatSheets = () => {
    const md = CHEAT_SHEETS.map(
      (s) =>
        `## ${s.code} – ${s.title}\n\n` +
        s.items.map((it) => `- **${it.label}:** \`${it.expr}\``).join('\n')
    ).join('\n\n---\n\n');
    downloadMarkdownFile('mca-sem2-cheat-sheets.md', `# MCA Semester II – Formula & Syntax Sheets\n\n${md}\n`);
  };

  const visibleNotes =
    filterCode === 'ALL' ? notes : notes.filter((n) => n.courseCode === filterCode);

  return (
    <div className="page-container">
      <div className="page-header no-print">
        <h1 className="page-title">
          {t('Notes, Bookmarks & Formula Sheets', 'नोट्स, बुकमार्क व फ़ॉर्मूला शीट')}
        </h1>
        <p>
          {t(
            'Write personal study notes, revisit bookmarked lessons, and print or download clean revision handouts.',
            'व्यक्तिगत नोट्स लिखें, बुकमार्क किए गए पाठ देखें और PDF/प्रिंट या Markdown डाउनलोड करें।'
          )}
        </p>
      </div>

      <div className="detail-tabs-bar no-print" role="tablist">
        <button
          type="button"
          role="tab"
          id="notes-tab-notes"
          className={`filter-tab ${activeTab === 'notes' ? 'active' : ''}`}
          onClick={() => setActiveTab('notes')}
        >
          <FileText size={13} style={{ marginRight: '0.3rem', verticalAlign: '-2px' }} />
          {t(`Personal Notes (${notes.length})`, `व्यक्तिगत नोट्स (${notes.length})`)}
        </button>
        <button
          type="button"
          role="tab"
          id="notes-tab-bookmarks"
          className={`filter-tab ${activeTab === 'bookmarks' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookmarks')}
        >
          <Bookmark size={13} style={{ marginRight: '0.3rem', verticalAlign: '-2px' }} />
          {t(`Bookmarks (${bookmarks.length})`, `बुकमार्क (${bookmarks.length})`)}
        </button>
        <button
          type="button"
          role="tab"
          id="notes-tab-sheets"
          className={`filter-tab ${activeTab === 'sheets' ? 'active' : ''}`}
          onClick={() => setActiveTab('sheets')}
        >
          {t('Formula & Syntax Sheets', 'फ़ॉर्मूला व सिंटैक्स शीट')}
        </button>
      </div>

      {/* Tab 1: Personal Notes Editor */}
      {activeTab === 'notes' && (
        <div className="notes-grid">
          <section className="panel no-print">
            <h2 className="section-heading" style={{ marginBottom: '0.75rem' }}>
              {editingId ? t('Edit Note', 'नोट संपादित करें') : t('Create New Note', 'नया नोट बनाएँ')}
            </h2>
            <form onSubmit={handleSave} className="auth-form">
              <div className="elective-select-field">
                <label htmlFor="note-course">{t('Course', 'विषय')}</label>
                <select
                  id="note-course"
                  value={courseCode}
                  onChange={(e) => setCourseCode(e.target.value)}
                >
                  {COURSE_OPTIONS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="elective-select-field">
                <label htmlFor="note-title">{t('Title', 'शीर्षक')}</label>
                <input
                  id="note-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t('e.g. Paging vs Segmentation Summary', 'जैसे: Paging बनाम Segmentation सारांश')}
                />
              </div>
              <div className="elective-select-field">
                <label htmlFor="note-body">{t('Study Notes', 'अध्ययन नोट्स')}</label>
                <textarea
                  id="note-body"
                  className="note-textarea"
                  required
                  rows={8}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder={t('Write key definitions, formulas, exam pointers...', 'मुख्य परिभाषाएँ, सूत्र और परीक्षा बिंदु लिखें...')}
                />
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button type="submit" id="save-note-btn" className="btn btn-primary" style={{ flex: 1 }}>
                  <Plus size={15} />
                  <span>{editingId ? t('Update Note', 'अपडेट करें') : t('Save Note', 'नोट सहेजें')}</span>
                </button>
                {editingId && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => { setEditingId(null); setTitle(''); setBody(''); }}
                  >
                    {t('Cancel', 'रद्द करें')}
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="panel">
            <div className="panel-header-inline no-print" style={{ flexWrap: 'wrap' }}>
              <h2 className="section-heading">{t('Saved Notes', 'सहेजे गए नोट्स')}</h2>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                <select
                  value={filterCode}
                  onChange={(e) => setFilterCode(e.target.value)}
                  className="notes-filter-select"
                  aria-label="Filter notes by course"
                >
                  <option value="ALL">{t('All Courses', 'सभी विषय')}</option>
                  {COURSE_OPTIONS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {notes.length > 0 && (
                  <>
                    <button type="button" className="btn-icon" onClick={handleExportAllNotes}>
                      <Download size={14} /> <span>.md</span>
                    </button>
                    <button type="button" className="btn-icon" onClick={() => window.print()}>
                      <Printer size={14} /> <span>PDF</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {visibleNotes.length === 0 ? (
              <p className="empty-state-copy">
                {t(
                  'No notes saved yet. Write your first summary note using the editor on the left!',
                  'अभी कोई नोट नहीं है। बाएँ एडिटर से अपना पहला नोट सहेजें!'
                )}
              </p>
            ) : (
              <div className="saved-notes-list">
                {visibleNotes.map((note) => (
                  <article key={note.id} className="saved-note-card">
                    <div className="saved-note-head">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span className="course-code-pill">{note.courseCode}</span>
                        <strong>{note.title}</strong>
                      </div>
                      <div className="no-print" style={{ display: 'flex', gap: '0.25rem' }}>
                        <button type="button" className="goal-delete-btn" onClick={() => startEdit(note)} aria-label="Edit note">
                          <Pencil size={14} />
                        </button>
                        <button type="button" className="goal-delete-btn" onClick={() => deleteNote(note.id)} aria-label="Delete note">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <p className="saved-note-body">{note.body}</p>
                    <span className="field-hint">
                      {new Date(note.updatedAt).toLocaleString()}
                    </span>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Tab 2: Bookmarked Topics */}
      {activeTab === 'bookmarks' && (
        <section className="panel">
          <h2 className="section-heading" style={{ marginBottom: '0.35rem' }}>
            {t('Bookmarked Lessons', 'बुकमार्क किए गए पाठ')}
          </h2>
          <p className="section-subheading">
            {t(
              'Click "Bookmark" inside any lesson to pin it here for fast exam revision.',
              'परीक्षा रिवीज़न के लिए किसी भी पाठ में "बुकमार्क" बटन दबाएँ।'
            )}
          </p>
          {bookmarks.length === 0 ? (
            <p className="empty-state-copy">
              {t('No topics bookmarked yet.', 'अभी कोई टॉपिक बुकमार्क नहीं है।')}
            </p>
          ) : (
            <ul className="bookmark-list">
              {bookmarks.map((bm) => (
                <li key={bm.key} className="bookmark-row">
                  <Link to={`/learn/${bm.code}/${bm.unitNumber}/${bm.topicNumber}`} className="bookmark-link">
                    <span className="course-code-pill">{bm.code}</span>
                    <span className="tag tag-blue">U{bm.unitNumber}.{bm.topicNumber}</span>
                    <strong>{bm.title}</strong>
                  </Link>
                  <button
                    type="button"
                    className="btn-icon no-print"
                    onClick={() => toggleBookmark(bm)}
                    aria-label="Remove bookmark"
                  >
                    <Trash2 size={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* Tab 3: Formula & Syntax Cheat Sheets */}
      {activeTab === 'sheets' && (
        <div className="dashboard-primary-stack">
          <div className="panel-header-inline no-print">
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {t('High-yield formulas & syntax for quick AKU Semester II revision.', 'त्वरित AKU सेमेस्टर II रिवीज़न के लिए मुख्य सूत्र व सिंटैक्स।')}
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="button" className="btn btn-secondary" onClick={handleExportCheatSheets} id="download-cheatsheet-md">
                <Download size={15} /> {t('Download .md', '.md डाउनलोड')}
              </button>
              <button type="button" className="btn btn-primary" onClick={() => window.print()} id="print-cheatsheet-pdf">
                <Printer size={15} /> {t('Print / Save PDF', 'प्रिंट / PDF सहेजें')}
              </button>
            </div>
          </div>

          <div className="cheat-grid">
            {CHEAT_SHEETS.map((sheet) => (
              <section key={sheet.code} className="panel cheat-card">
                <div className="lesson-header-badges" style={{ marginBottom: '0.5rem' }}>
                  <span className="course-code-pill">{sheet.code}</span>
                </div>
                <h2 className="section-heading" style={{ fontSize: '1.02rem', marginBottom: '0.75rem' }}>
                  {sheet.title}
                </h2>
                <ul className="cheat-item-list">
                  {sheet.items.map((item, i) => (
                    <li key={i} className="cheat-item">
                      <span className="cheat-label">{item.label}</span>
                      <code className="cheat-expr">{item.expr}</code>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
