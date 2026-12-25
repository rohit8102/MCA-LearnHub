import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ChevronDown, ChevronRight, Circle, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useLearning } from '../../context/LearningContext';
import { isAuthoredLesson, makeTopicKey } from '../../data/lessons/lessonBuilder';

export default function LessonLeftSidebar({ syllabus, activeUnit, activeTopic }) {
  const { t } = useLanguage();
  const { completedTopics } = useLearning();
  const [openUnits, setOpenUnits] = useState(() => ({ [Number(activeUnit)]: true }));

  const toggleUnit = (num) => {
    setOpenUnits((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  return (
    <aside className="lesson-left-pane" aria-label="Course units and topics navigation">
      <div className="lesson-pane-head">
        <Link to={`/subjects/${syllabus.code}`} className="lesson-back-link">
          <ArrowLeft size={14} />
          <span>{syllabus.code} {t('Overview', 'सारांश')}</span>
        </Link>
        <h2 className="lesson-course-name">{syllabus.title}</h2>
      </div>

      <div className="lesson-unit-tree">
        {syllabus.units.map((unit) => {
          const isOpen = openUnits[unit.number] ?? unit.number === Number(activeUnit);
          return (
            <div key={unit.number} className="lesson-tree-unit">
              <button
                type="button"
                className="lesson-tree-unit-btn"
                onClick={() => toggleUnit(unit.number)}
                aria-expanded={isOpen}
              >
                {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                <span>
                  <strong>U{unit.number}:</strong> {unit.title}
                </span>
              </button>

              {isOpen && (
                <ul className="lesson-tree-topics">
                  {unit.topics.map((topicTitle, idx) => {
                    const topicNumber = idx + 1;
                    const key = makeTopicKey(syllabus.code, unit.number, topicNumber);
                    const isActive =
                      unit.number === Number(activeUnit) && topicNumber === Number(activeTopic);
                    const isDone = Boolean(completedTopics[key]);
                    const hasFullLesson = isAuthoredLesson(syllabus.code, unit.number, topicNumber);

                    return (
                      <li key={key}>
                        <Link
                          to={`/learn/${syllabus.code}/${unit.number}/${topicNumber}`}
                          className={`lesson-tree-topic-link ${isActive ? 'active' : ''} ${
                            isDone ? 'is-done' : ''
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 size={14} className="goal-icon-done" />
                          ) : (
                            <Circle size={14} className="goal-icon-pending" />
                          )}
                          <span className="lesson-topic-text">{topicTitle}</span>
                          {hasFullLesson && (
                            <Sparkles
                              size={12}
                              className="full-lesson-spark"
                              title="Full 5-level bilingual lesson"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
