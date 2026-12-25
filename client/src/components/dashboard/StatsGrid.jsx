import { BookOpenCheck, Clock, FlaskConical, TrendingUp } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useLearning } from '../../context/LearningContext';

export default function StatsGrid() {
  const { t } = useLanguage();
  const { overallStats } = useLearning();

  const metrics = [
    {
      id: 'stat-overall',
      label: t('Overall Progress', 'कुल प्रगति'),
      value: `${overallStats.overallPercent}%`,
      hint: t('6 Theory + 3 Lab courses', '6 थ्योरी + 3 लैब विषय'),
      icon: TrendingUp,
      tone: 'blue',
    },
    {
      id: 'stat-completed',
      label: t('Completed Units', 'पूर्ण यूनिट'),
      value: `${overallStats.totalCompleted} / ${overallStats.totalUnits}`,
      hint: t('Marked done by you', 'आपके द्वारा पूर्ण चिह्नित'),
      icon: BookOpenCheck,
      tone: 'teal',
    },
    {
      id: 'stat-pending',
      label: t('Pending Units', 'शेष यूनिट'),
      value: `${overallStats.pendingUnits}`,
      hint: t('Remaining in Semester II', 'सेमेस्टर II में शेष'),
      icon: Clock,
      tone: 'amber',
    },
    {
      id: 'stat-labs',
      label: t('Practical Progress', 'प्रैक्टिकल प्रगति'),
      value: `${overallStats.labPercent}%`,
      hint: `${overallStats.labCompleted}/${overallStats.labTotal} ${t('lab modules', 'लैब मॉड्यूल')}`,
      icon: FlaskConical,
      tone: 'indigo',
    },
  ];

  return (
    <section className="kpi-grid" aria-label="Learning progress summary">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <article key={metric.id} className="kpi-card" id={metric.id}>
            <div className={`kpi-icon tone-${metric.tone}`}>
              <Icon size={20} aria-hidden="true" />
            </div>
            <div className="kpi-body">
              <span className="kpi-label">{metric.label}</span>
              <strong className="kpi-value">{metric.value}</strong>
              <span className="kpi-hint">{metric.hint}</span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
