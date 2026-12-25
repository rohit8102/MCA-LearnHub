import { useState } from 'react';
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Interactive Level 5 Assessment block with clickable MCQs,
 * instant feedback + explanations, and short/long exam questions.
 */
export default function LessonAssessment({ assessment }) {
  const { t } = useLanguage();
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const selectOption = (qIndex, optIndex) => {
    setSelectedAnswers((prev) => ({ ...prev, [qIndex]: optIndex }));
  };

  return (
    <div className="assessment-stack">
      {assessment.mcqs?.length > 0 && (
        <div>
          <h4 className="assessment-group-title">
            <HelpCircle size={16} /> {t('Practice MCQs', 'अभ्यास MCQ')}
          </h4>
          <div className="mcq-list">
            {assessment.mcqs.map((mcq, qIdx) => {
              const picked = selectedAnswers[qIdx];
              const isAnswered = picked !== undefined;
              const isCorrect = picked === mcq.answer;

              return (
                <div key={qIdx} className="mcq-card">
                  <p className="mcq-question">
                    <span className="mcq-num">Q{qIdx + 1}.</span> {mcq.question}
                  </p>
                  <div className="mcq-options">
                    {mcq.options.map((opt, oIdx) => {
                      let stateClass = '';
                      if (isAnswered) {
                        if (oIdx === mcq.answer) stateClass = 'is-correct';
                        else if (oIdx === picked) stateClass = 'is-wrong';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          className={`mcq-option-btn ${stateClass}`}
                          onClick={() => selectOption(qIdx, oIdx)}
                        >
                          <span className="mcq-letter">{String.fromCharCode(65 + oIdx)}</span>
                          <span style={{ flex: 1 }}>{opt}</span>
                          {isAnswered && oIdx === mcq.answer && <CheckCircle2 size={16} />}
                          {isAnswered && oIdx === picked && oIdx !== mcq.answer && <XCircle size={16} />}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <p className={`mcq-explanation ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
                      <strong>
                        {isCorrect ? t('Correct! ', 'सही! ') : t('Not quite. ', 'गलत। ')}
                      </strong>
                      {mcq.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {assessment.shortQuestions?.length > 0 && (
        <div className="practical-sub-box">
          <h4>{t('Short-Answer Questions (2–5 Marks)', 'लघु उत्तरीय प्रश्न (2–5 अंक)')}</h4>
          <ol className="assessment-q-list">
            {assessment.shortQuestions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ol>
        </div>
      )}

      {assessment.longQuestions?.length > 0 && (
        <div className="practical-sub-box">
          <h4>{t('Long-Answer Questions (10–14 Marks)', 'दीर्घ उत्तरीय प्रश्न (10–14 अंक)')}</h4>
          <ol className="assessment-q-list">
            {assessment.longQuestions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
