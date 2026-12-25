/**
 * Lesson Resolver & Syllabus-Honest Study Guide Builder (Phase 4)
 *
 * Returns a full authored 5-level bilingual lesson when available.
 * For every other official topic among the 435 syllabus entries, it builds a
 * structured 5-level study guide strictly anchored to the AKU syllabus PDF
 * (unit, course objectives, COs, and textbooks) — never fabricating claims.
 */
import { CORE_LESSONS } from './coreLessons';
import { ELECTIVE_LESSONS } from './electiveLessons';
import { getDetailedSyllabus } from '../syllabusIndex';

export const AUTHORED_LESSONS = {
  ...CORE_LESSONS,
  ...ELECTIVE_LESSONS,
};

export function makeTopicKey(code, unitNumber, topicIndex1Based) {
  return `${String(code).toUpperCase()}:${unitNumber}:${topicIndex1Based}`;
}

export function isAuthoredLesson(code, unitNumber, topicIndex1Based) {
  return Boolean(AUTHORED_LESSONS[makeTopicKey(code, unitNumber, topicIndex1Based)]);
}

/**
 * Flatten all topics in a theory course for clean Prev / Next navigation.
 */
export function getCourseTopicSequence(code) {
  const syllabus = getDetailedSyllabus(code);
  if (!syllabus || !Array.isArray(syllabus.units)) return [];

  const list = [];
  syllabus.units.forEach((unit) => {
    unit.topics.forEach((topicTitle, idx) => {
      const topicNumber = idx + 1;
      list.push({
        key: makeTopicKey(code, unit.number, topicNumber),
        code: syllabus.code,
        unitNumber: unit.number,
        unitTitle: unit.title,
        topicNumber,
        title: topicTitle,
        isAuthored: isAuthoredLesson(code, unit.number, topicNumber),
      });
    });
  });
  return list;
}

/**
 * Build an honest, syllabus-grounded 5-level study guide scaffold for any official topic.
 */
export function getLessonContent(code, unitNumber, topicNumber) {
  const syllabus = getDetailedSyllabus(code);
  if (!syllabus || !Array.isArray(syllabus.units)) return null;

  const unit = syllabus.units.find((u) => u.number === Number(unitNumber));
  if (!unit) return null;

  const idx = Number(topicNumber) - 1;
  const topicTitle = unit.topics[idx];
  if (!topicTitle) return null;

  const key = makeTopicKey(code, unit.number, Number(topicNumber));
  const authored = AUTHORED_LESSONS[key];
  const prevTopic = idx > 0 ? unit.topics[idx - 1] : null;
  const nextTopic = idx < unit.topics.length - 1 ? unit.topics[idx + 1] : null;
  const matchingCO = syllabus.outcomes?.[unit.number - 1] || syllabus.outcomes?.[0] || '';
  const matchingObj = syllabus.objectives?.[unit.number - 1] || syllabus.objectives?.[0] || '';
  const primaryRef = syllabus.references?.[0] || 'Official AKU Semester II Reference List';

  if (authored) {
    return {
      key,
      code: syllabus.code,
      courseTitle: syllabus.title,
      unitNumber: unit.number,
      unitTitle: unit.title,
      unitHours: unit.hours,
      topicNumber: Number(topicNumber),
      title: topicTitle,
      ...authored,
    };
  }

  return {
    key,
    isAuthored: false,
    code: syllabus.code,
    courseTitle: syllabus.title,
    unitNumber: unit.number,
    unitTitle: unit.title,
    unitHours: unit.hours,
    topicNumber: Number(topicNumber),
    title: topicTitle,
    difficulty: Number(unitNumber) <= 1 ? 'Beginner' : Number(unitNumber) <= 3 ? 'Intermediate' : 'Advanced',
    estimatedMinutes: 15,
    diagram: null,
    prerequisites: prevTopic
      ? [`Review the preceding official topic: "${prevTopic}".`]
      : [`Basic orientation to ${syllabus.title} (${syllabus.code}).`],
    prerequisitesHi: prevTopic
      ? [`पिछले आधिकारिक टॉपिक की समीक्षा करें: "${prevTopic}"।`]
      : [`${syllabus.title} (${syllabus.code}) की बुनियादी जानकारी।`],
    objectives: [
      `Master "${topicTitle}" as prescribed under Unit ${unit.number}: ${unit.title}.`,
      matchingObj,
    ].filter(Boolean),
    objectivesHi: [
      `यूनिट ${unit.number} (${unit.title}) के अंतर्गत "${topicTitle}" को स्पष्ट रूप से समझें।`,
      matchingObj,
    ].filter(Boolean),
    levels: {
      beginner: {
        summary: `This structured study guide anchors "${topicTitle}" to the official AKU Patna syllabus (Unit ${unit.number}: ${unit.title}, ${unit.hours} hrs). Detailed handwritten notes for this specific topic are queued in our content expansion pass — use the official objectives, textbook reference, and 5-level checklist below while studying.`,
        summaryHi: `यह स्टडी गाइड "${topicTitle}" को आधिकारिक AKU पटना सिलेबस (यूनिट ${unit.number}: ${unit.title}, ${unit.hours} घंटे) से जोड़ता है। विस्तृत हस्तलिखित नोट्स आगे जोड़े जाएँगे — तब तक नीचे दिए गए आधिकारिक उद्देश्य, संदर्भ पुस्तक और 5-लेवल चेकलिस्ट से अध्ययन करें।`,
        points: [
          {
            title: 'What to clarify first',
            titleHi: 'पहले क्या समझें',
            body: `Write a simple 2-line definition of "${topicTitle}" in your own words and note one real-world use case.`,
            bodyHi: `"${topicTitle}" की अपने शब्दों में 2 लाइन की परिभाषा और एक वास्तविक जीवन उदाहरण लिखें।`,
          },
          {
            title: 'Official Course Outcome Link',
            titleHi: 'आधिकारिक कोर्स परिणाम (CO)',
            body: matchingCO || 'Linked directly to the official course outcomes.',
            bodyHi: matchingCO || 'आधिकारिक कोर्स परिणाम से सीधे जुड़ा है।',
          },
        ],
        terms: [
          {
            term: 'Official Unit',
            meaning: `Unit ${unit.number}: ${unit.title} (${unit.hours} hrs)`,
            meaningHi: `यूनिट ${unit.number}: ${unit.title} (${unit.hours} घंटे)`,
          },
        ],
      },
      intermediate: {
        explanation: `Connect "${topicTitle}" with adjacent syllabus topics inside Unit ${unit.number}. Draw a quick flow/block diagram before memorizing definitions.`,
        explanationHi: `यूनिट ${unit.number} के आस-पास के टॉपिक के साथ "${topicTitle}" को जोड़ें और परिभाषा रटने से पहले एक सरल ब्लॉक डायग्राम बनाएँ।`,
        steps: [
          prevTopic ? `Previous topic link: ${prevTopic}` : `Starting topic of Unit ${unit.number}: ${unit.title}`,
          `Core focus: ${topicTitle}`,
          nextTopic ? `Leads into: ${nextTopic}` : `Final topic in Unit ${unit.number} — revise unit summary next.`,
        ],
        stepsHi: [
          prevTopic ? `पिछला टॉपिक: ${prevTopic}` : `यूनिट ${unit.number} का प्रारंभिक टॉपिक`,
          `मुख्य बिंदु: ${topicTitle}`,
          nextTopic ? `अगला टॉपिक: ${nextTopic}` : `यूनिट ${unit.number} का अंतिम टॉपिक — अब रिवीज़न करें।`,
        ],
      },
      advanced: {
        explanation: `For full-mark AKU ESE answers, compare "${topicTitle}" against related alternatives, note advantages/limitations, and cite one industry or practical application.`,
        explanationHi: `AKU ESE परीक्षा में अच्छे अंकों के लिए "${topicTitle}" की तुलना विकल्पों से करें, लाभ/सीमाएँ लिखें और एक व्यावहारिक उपयोग बताएँ।`,
        useCases: [`Recommended textbook source: ${primaryRef}`],
      },
      practical: {
        problem: `Apply or diagram "${topicTitle}" in your study notebook.`,
        problemHi: `अपनी नोटबुक में "${topicTitle}" का अभ्यास या डायग्राम बनाएँ।`,
        language: 'text',
        code: `Study Checklist – ${syllabus.code} (Unit ${unit.number}.${topicNumber})\n[ ] Define "${topicTitle}" in simple terms\n[ ] Draw one labeled block/architecture diagram\n[ ] Write 2 advantages & 2 limitations\n[ ] Solve 1 past exam / textbook example\n[ ] Reference: ${primaryRef}`,
        lineByLine: [
          'Check off each item as you revise from lectures or the recommended textbook.',
          'Mark this topic completed in the right sidebar once you can explain it without notes.',
        ],
        runCommand: 'Self-study active recall checklist',
        sampleInput: `${syllabus.code} Unit ${unit.number}`,
        expectedOutput: `Clear exam-ready revision summary for "${topicTitle}"`,
        outputNote: 'Tip: Interactive code labs & solutions appear in Phase 5 & Phase 6.',
        commonErrors: [
          'Skipping prerequisites before memorizing formulas or technical definitions.',
        ],
      },
      assessment: {
        mcqs: [],
        shortQuestions: [
          `Define "${topicTitle}" and explain why it is important in ${syllabus.title}.`,
          `List two key characteristics or applications of "${topicTitle}".`,
        ],
        longQuestions: [
          `Explain "${topicTitle}" in detail with suitable examples, diagrams, advantages, and limitations (aligned with CO${unit.number}).`,
        ],
      },
    },
  };
}
