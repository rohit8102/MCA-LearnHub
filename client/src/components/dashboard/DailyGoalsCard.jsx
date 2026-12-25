import { useState } from 'react';
import { CheckCircle2, Circle, Plus, Target, Trash2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useLearning } from '../../context/LearningContext';

export default function DailyGoalsCard() {
  const { t } = useLanguage();
  const { dailyGoals, toggleGoal, addCustomGoal, removeGoal } = useLearning();
  const [newGoalText, setNewGoalText] = useState('');

  const completedCount = dailyGoals.filter((g) => g.done).length;
  const totalCount = dailyGoals.length;

  const handleAdd = (event) => {
    event.preventDefault();
    if (!newGoalText.trim()) return;
    addCustomGoal(newGoalText);
    setNewGoalText('');
  };

  return (
    <section className="panel" aria-label="Daily learning goals">
      <div className="panel-header-inline">
        <div>
          <h2 className="section-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Target size={18} />
            {t('Daily Learning Goals', 'दैनिक अध्ययन लक्ष्य')}
          </h2>
          <p className="section-subheading" style={{ marginBottom: 0 }}>
            {completedCount}/{totalCount} {t('completed today', 'आज पूर्ण')}
          </p>
        </div>
        <span className="tag tag-teal">
          {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}%
        </span>
      </div>

      <ul className="goals-list">
        {dailyGoals.map((goal) => (
          <li key={goal.id} className={`goal-item ${goal.done ? 'is-done' : ''}`}>
            <button
              type="button"
              className="goal-check-btn"
              onClick={() => toggleGoal(goal.id)}
              aria-pressed={goal.done}
            >
              {goal.done ? (
                <CheckCircle2 size={18} className="goal-icon-done" />
              ) : (
                <Circle size={18} className="goal-icon-pending" />
              )}
              <span>{t(goal.text, goal.textHi)}</span>
            </button>

            {goal.isCustom && (
              <button
                type="button"
                className="goal-delete-btn"
                onClick={() => removeGoal(goal.id)}
                aria-label="Delete custom goal"
              >
                <Trash2 size={14} />
              </button>
            )}
          </li>
        ))}
      </ul>

      <form className="goal-add-form" onSubmit={handleAdd}>
        <input
          type="text"
          id="new-goal-input"
          value={newGoalText}
          onChange={(e) => setNewGoalText(e.target.value)}
          placeholder={t('Add a custom study goal...', 'नया अध्ययन लक्ष्य जोड़ें...')}
          aria-label="Add a custom study goal"
        />
        <button type="submit" className="btn btn-secondary" id="add-goal-btn">
          <Plus size={15} />
          <span>{t('Add', 'जोड़ें')}</span>
        </button>
      </form>
    </section>
  );
}
