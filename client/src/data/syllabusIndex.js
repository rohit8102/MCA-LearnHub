/**
 * Unified Semester II Syllabus Index (Phase 3)
 * Single source of truth connecting all 12 theory courses and 6 practical labs
 * extracted verbatim from AKU Patna MCA Semester I-IV Final-Syllabus.pdf (pages 27–65).
 */
import { MC201 } from './subjects/mc201.js';
import { MC202 } from './subjects/mc202.js';
import { MC203 } from './subjects/mc203.js';
import { MC206 } from './subjects/mc206.js';
import { MC204A, MC204B, MC204C, MC204D } from './subjects/pe2.js';
import { MC205A, MC205B, MC205C, MC205D } from './subjects/pe3.js';
import { MC207 } from './labs/mc207.js';
import { MC208 } from './labs/mc208.js';
import { MC209A, MC209B, MC209C, MC209D } from './labs/mc209.js';

export const DETAILED_SYLLABUS_BY_CODE = {
  MC201,
  MC202,
  MC203,
  MC204A,
  MC204B,
  MC204C,
  MC204D,
  MC205A,
  MC205B,
  MC205C,
  MC205D,
  MC206,
  MC207,
  MC208,
  MC209A,
  MC209B,
  MC209C,
  MC209D,
};

export function getDetailedSyllabus(code) {
  return DETAILED_SYLLABUS_BY_CODE[String(code || '').toUpperCase()] || null;
}

/** Aggregated counts directly computed from extracted PDF records */
export function getSyllabusStats() {
  const entries = Object.values(DETAILED_SYLLABUS_BY_CODE);
  let totalUnits = 0;
  let totalTopics = 0;
  let totalAssignments = 0;
  let totalOutcomes = 0;
  let totalReferences = 0;

  entries.forEach((entry) => {
    if (Array.isArray(entry.units)) {
      totalUnits += entry.units.length;
      entry.units.forEach((unit) => {
        totalTopics += Array.isArray(unit.topics) ? unit.topics.length : 0;
      });
    }
    if (Array.isArray(entry.assignments)) {
      totalAssignments += entry.assignments.length;
    }
    if (Array.isArray(entry.outcomes)) {
      totalOutcomes += entry.outcomes.length;
    }
    if (Array.isArray(entry.references)) {
      totalReferences += entry.references.length;
    }
  });

  return {
    totalCourses: entries.length,
    totalTheoryCourses: entries.filter((e) => Array.isArray(e.units)).length,
    totalLabCourses: entries.filter((e) => Array.isArray(e.assignments)).length,
    totalUnits,
    totalTopics,
    totalAssignments,
    totalOutcomes,
    totalReferences,
  };
}

/** Search across every extracted topic, subtopic, unit title, and lab assignment */
export function matchesSyllabusQuery(code, query) {
  const entry = getDetailedSyllabus(code);
  if (!entry || !query) return false;
  const q = query.trim().toLowerCase();
  if (!q) return false;

  if (Array.isArray(entry.units)) {
    const unitHit = entry.units.some(
      (unit) =>
        unit.title.toLowerCase().includes(q) ||
        unit.topics.some((topic) => topic.toLowerCase().includes(q))
    );
    if (unitHit) return true;
  }

  if (Array.isArray(entry.assignments)) {
    const labHit = entry.assignments.some(
      (item) =>
        item.title.toLowerCase().includes(q) || item.statement.toLowerCase().includes(q)
    );
    if (labHit) return true;
  }

  return false;
}
