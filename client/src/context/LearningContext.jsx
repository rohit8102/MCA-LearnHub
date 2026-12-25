import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_DAILY_GOALS, SUBJECT_CATALOG } from '../data/dashboardData';
import { fetchServerProgress, saveServerProgress } from '../services/api';
import { getStorageItem, setStorageItem } from '../utils/storage';
import { useAuth } from './AuthContext';

const LearningContext = createContext(null);

const STORAGE_KEYS = {
  electives: 'mca_learnhub_electives_v1',
  completedUnits: 'mca_learnhub_completed_units_v1',
  dailyGoals: 'mca_learnhub_daily_goals_v1',
  lastVisited: 'mca_learnhub_last_visited_v1',
  activeDates: 'mca_learnhub_active_dates_v1',
  recentActions: 'mca_learnhub_recent_actions_v1',
};

const DEFAULT_ELECTIVES = {
  pe2: 'MC204B',
  pe3: 'MC205B',
  pe2Lab: 'MC209B',
};

function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

function calculateStreak(dates) {
  if (!Array.isArray(dates) || dates.length === 0) return 0;
  const uniqueSet = new Set(dates);
  let streak = 0;
  const cursor = new Date();

  // If today is not yet active, allow streak ending yesterday to still show
  const todayKey = getTodayKey();
  if (!uniqueSet.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (true) {
    const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(
      cursor.getDate()
    ).padStart(2, '0')}`;
    if (!uniqueSet.has(key)) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

/**
 * Manages client-side learning state with localStorage persistence AND
 * automatic server sync via /api/progress when signed in.
 */
export function LearningProvider({ children }) {
  const { token, isAuthenticated } = useAuth();
  const hydratedRef = useRef(false);

  const [selectedElectives, setSelectedElectives] = useState(() =>
    getStorageItem(STORAGE_KEYS.electives, DEFAULT_ELECTIVES)
  );
  const [completedUnits, setCompletedUnits] = useState(() =>
    getStorageItem(STORAGE_KEYS.completedUnits, {})
  );
  const [completedTopics, setCompletedTopics] = useState(() =>
    getStorageItem('mca_learnhub_completed_topics_v1', {})
  );
  const [completedAssignments, setCompletedAssignments] = useState(() =>
    getStorageItem('mca_learnhub_completed_assignments_v1', {})
  );
  const [quizHistory, setQuizHistory] = useState(() =>
    getStorageItem('mca_learnhub_quiz_history_v1', [])
  );
  const [dailyGoals, setDailyGoals] = useState(() =>
    getStorageItem(STORAGE_KEYS.dailyGoals, DEFAULT_DAILY_GOALS)
  );
  const [lastVisited, setLastVisited] = useState(() =>
    getStorageItem(STORAGE_KEYS.lastVisited, { courseCode: 'MC201', unitNumber: 1, topicNumber: 1 })
  );
  const [activeDates, setActiveDates] = useState(() =>
    getStorageItem(STORAGE_KEYS.activeDates, [])
  );
  const [recentActions, setRecentActions] = useState(() =>
    getStorageItem(STORAGE_KEYS.recentActions, [])
  );
  const [bookmarks, setBookmarks] = useState(() =>
    getStorageItem('mca_learnhub_bookmarks_v1', [])
  );
  const [notes, setNotes] = useState(() =>
    getStorageItem('mca_learnhub_notes_v1', [])
  );
  const [searchQuery, setSearchQuery] = useState('');

  // Pull server progress once after sign-in
  useEffect(() => {
    if (!isAuthenticated || !token) {
      hydratedRef.current = false;
      return undefined;
    }
    let active = true;
    fetchServerProgress(token)
      .then((res) => {
        if (!active || !res.progress) return;
        const p = res.progress;
        // Only overwrite local state when the server actually has saved records
        const hasServerData =
          Object.keys(p.completedUnits || {}).length > 0 ||
          Object.keys(p.completedTopics || {}).length > 0 ||
          Object.keys(p.completedAssignments || {}).length > 0 ||
          (p.quizHistory || []).length > 0 ||
          (p.bookmarks || []).length > 0 ||
          (p.notes || []).length > 0;
        if (hasServerData) {
          if (p.selectedElectives) setSelectedElectives(p.selectedElectives);
          if (p.completedUnits) setCompletedUnits(p.completedUnits);
          if (p.completedTopics) setCompletedTopics(p.completedTopics);
          if (p.completedAssignments) setCompletedAssignments(p.completedAssignments);
          if (Array.isArray(p.dailyGoals) && p.dailyGoals.length > 0) setDailyGoals(p.dailyGoals);
          if (Array.isArray(p.quizHistory)) setQuizHistory(p.quizHistory);
          if (p.lastVisited) setLastVisited(p.lastVisited);
          if (Array.isArray(p.activeDates)) setActiveDates(p.activeDates);
          if (Array.isArray(p.recentActions)) setRecentActions(p.recentActions);
          if (Array.isArray(p.bookmarks)) setBookmarks(p.bookmarks);
          if (Array.isArray(p.notes)) setNotes(p.notes);
        }
        hydratedRef.current = true;
      })
      .catch(() => {
        hydratedRef.current = true;
      });
    return () => {
      active = false;
    };
  }, [isAuthenticated, token]);

  // Debounced push to backend whenever authenticated user changes progress
  useEffect(() => {
    if (!isAuthenticated || !token || !hydratedRef.current) return undefined;
    const timer = setTimeout(() => {
      saveServerProgress(token, {
        selectedElectives,
        completedUnits,
        completedTopics,
        completedAssignments,
        dailyGoals,
        quizHistory,
        lastVisited,
        activeDates,
        recentActions,
        bookmarks,
        notes,
      }).catch(() => {
        // Offline / server paused; localStorage still holds the latest copy
      });
    }, 600);
    return () => clearTimeout(timer);
  }, [
    isAuthenticated,
    token,
    selectedElectives,
    completedUnits,
    completedTopics,
    completedAssignments,
    dailyGoals,
    quizHistory,
    lastVisited,
    activeDates,
    recentActions,
    bookmarks,
    notes,
  ]);

  useEffect(() => setStorageItem(STORAGE_KEYS.electives, selectedElectives), [selectedElectives]);
  useEffect(() => setStorageItem(STORAGE_KEYS.completedUnits, completedUnits), [completedUnits]);
  useEffect(
    () => setStorageItem('mca_learnhub_completed_topics_v1', completedTopics),
    [completedTopics]
  );
  useEffect(
    () => setStorageItem('mca_learnhub_completed_assignments_v1', completedAssignments),
    [completedAssignments]
  );
  useEffect(
    () => setStorageItem('mca_learnhub_quiz_history_v1', quizHistory),
    [quizHistory]
  );
  useEffect(() => setStorageItem(STORAGE_KEYS.dailyGoals, dailyGoals), [dailyGoals]);
  useEffect(() => setStorageItem(STORAGE_KEYS.lastVisited, lastVisited), [lastVisited]);
  useEffect(() => setStorageItem(STORAGE_KEYS.activeDates, activeDates), [activeDates]);
  useEffect(() => setStorageItem(STORAGE_KEYS.recentActions, recentActions), [recentActions]);
  useEffect(() => setStorageItem('mca_learnhub_bookmarks_v1', bookmarks), [bookmarks]);
  useEffect(() => setStorageItem('mca_learnhub_notes_v1', notes), [notes]);

  const recordStudyActivity = (courseCode, label) => {
    const today = getTodayKey();
    setActiveDates((prev) => (prev.includes(today) ? prev : [...prev, today]));
    if (courseCode && label) {
      setRecentActions((prev) => {
        const next = [
          {
            id: `${Date.now()}`,
            courseCode,
            label,
            timestamp: new Date().toISOString(),
          },
          ...prev.filter((item) => !(item.courseCode === courseCode && item.label === label)),
        ];
        return next.slice(0, 5);
      });
    }
  };

  /** Activate a selected track for pe2, pe3, or pe2Lab */
  const setElectiveTrack = (category, code) => {
    setSelectedElectives((prev) => {
      const updated = { ...prev, [category]: code };
      // Keep PE-II Lab paired by default when switching PE-II track letter (A/B/C/D)
      if (category === 'pe2' && /^MC204[A-D]$/.test(code)) {
        updated.pe2Lab = `MC209${code.slice(-1)}`;
      }
      return updated;
    });
  };

  /** Toggle completion for an official unit inside a course */
  const toggleUnitCompletion = (courseCode, unitNumber, unitTitle) => {
    setCompletedUnits((prev) => {
      const current = prev[courseCode] || [];
      const exists = current.includes(unitNumber);
      const updatedList = exists
        ? current.filter((n) => n !== unitNumber)
        : [...current, unitNumber].sort((a, b) => a - b);

      if (!exists) {
        recordStudyActivity(courseCode, `Unit ${unitNumber}: ${unitTitle}`);
      }
      return { ...prev, [courseCode]: updatedList };
    });
  };

  /** Toggle completion for an individual topic lesson */
  const toggleTopicCompletion = (topicKey, courseCode, topicTitle) => {
    setCompletedTopics((prev) => {
      const nextValue = !prev[topicKey];
      if (nextValue) {
        recordStudyActivity(courseCode, topicTitle);
      }
      return { ...prev, [topicKey]: nextValue };
    });
  };

  /** Toggle completion for an individual practical lab assignment */
  const toggleAssignmentCompletion = (labCode, assignmentNumber, title) => {
    const key = `${String(labCode).toUpperCase()}:${assignmentNumber}`;
    setCompletedAssignments((prev) => {
      const nextValue = !prev[key];
      if (nextValue) {
        recordStudyActivity(labCode, `Lab #${assignmentNumber}: ${title}`);
      }
      return { ...prev, [key]: nextValue };
    });
  };

  const saveQuizResult = ({ subject, correct, total, percent }) => {
    const entry = {
      id: `${Date.now()}`,
      subject,
      correct,
      total,
      percent,
      takenAt: new Date().toISOString(),
    };
    setQuizHistory((prev) => [entry, ...prev].slice(0, 20));
    recordStudyActivity('QUIZ', `${subject}: ${correct}/${total} (${percent}%)`);
  };

  const getLabAssignmentCount = useCallback(
    (labCode) => {
      const prefix = `${String(labCode).toUpperCase()}:`;
      return Object.entries(completedAssignments).filter(
        ([k, v]) => k.startsWith(prefix) && Boolean(v)
      ).length;
    },
    [completedAssignments]
  );

  const markCourseVisited = (courseCode, unitNumber = 1, topicNumber = 1) => {
    setLastVisited({ courseCode, unitNumber, topicNumber });
  };

  /** Daily goals actions */
  const toggleGoal = (goalId) => {
    setDailyGoals((prev) =>
      prev.map((goal) => {
        if (goal.id !== goalId) return goal;
        const nextDone = !goal.done;
        if (nextDone) {
          recordStudyActivity('GOAL', goal.text);
        }
        return { ...goal, done: nextDone };
      })
    );
  };

  const addCustomGoal = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setDailyGoals((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        text: trimmed,
        textHi: trimmed,
        done: false,
        isCustom: true,
      },
    ]);
  };

  const removeGoal = (goalId) => {
    setDailyGoals((prev) => prev.filter((goal) => goal.id !== goalId));
  };

  /** Compute active enrolled courses (6 theory + 3 labs) */
  const activeTheoryCourses = useMemo(
    () =>
      SUBJECT_CATALOG.filter(
        (item) =>
          item.category === 'core' ||
          item.code === selectedElectives.pe2 ||
          item.code === selectedElectives.pe3
      ),
    [selectedElectives]
  );

  const activeLabCourses = useMemo(
    () =>
      SUBJECT_CATALOG.filter(
        (item) => item.category === 'lab' || item.code === selectedElectives.pe2Lab
      ),
    [selectedElectives]
  );

  const getCourseProgress = useCallback(
    (course) => {
      const total = course.units.length;
      const completed = (completedUnits[course.code] || []).filter((num) =>
        course.units.some((u) => u.number === num)
      ).length;
      const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { completed, total, percent };
    },
    [completedUnits]
  );

  const overallStats = useMemo(() => {
    const theoryStats = activeTheoryCourses.reduce(
      (acc, course) => {
        const p = getCourseProgress(course);
        acc.completed += p.completed;
        acc.total += p.total;
        return acc;
      },
      { completed: 0, total: 0 }
    );

    const labStats = activeLabCourses.reduce(
      (acc, course) => {
        const p = getCourseProgress(course);
        acc.completed += p.completed;
        acc.total += p.total;
        return acc;
      },
      { completed: 0, total: 0 }
    );

    const totalCompleted = theoryStats.completed + labStats.completed;
    const totalUnits = theoryStats.total + labStats.total;
    const overallPercent = totalUnits > 0 ? Math.round((totalCompleted / totalUnits) * 100) : 0;
    const labPercent = labStats.total > 0 ? Math.round((labStats.completed / labStats.total) * 100) : 0;

    return {
      theoryCompleted: theoryStats.completed,
      theoryTotal: theoryStats.total,
      labCompleted: labStats.completed,
      labTotal: labStats.total,
      labPercent,
      totalCompleted,
      totalUnits,
      pendingUnits: Math.max(totalUnits - totalCompleted, 0),
      overallPercent,
      streak: calculateStreak(activeDates),
    };
  }, [activeTheoryCourses, activeLabCourses, getCourseProgress, activeDates]);

  const toggleBookmark = ({ key, code, unitNumber, topicNumber, title }) => {
    setBookmarks((prev) => {
      const exists = prev.some((item) => item.key === key);
      if (exists) return prev.filter((item) => item.key !== key);
      return [
        { key, code, unitNumber, topicNumber, title, savedAt: new Date().toISOString() },
        ...prev,
      ];
    });
  };

  const isBookmarked = useCallback(
    (key) => bookmarks.some((item) => item.key === key),
    [bookmarks]
  );

  const saveNote = ({ id, courseCode, title, body }) => {
    const cleanTitle = String(title || '').trim();
    const cleanBody = String(body || '').trim();
    if (!cleanTitle || !cleanBody) return;
    const now = new Date().toISOString();
    setNotes((prev) => {
      if (id) {
        return prev.map((n) =>
          n.id === id ? { ...n, courseCode, title: cleanTitle, body: cleanBody, updatedAt: now } : n
        );
      }
      return [{ id: `note-${Date.now()}`, courseCode, title: cleanTitle, body: cleanBody, updatedAt: now }, ...prev];
    });
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const value = {
    selectedElectives,
    setElectiveTrack,
    completedUnits,
    toggleUnitCompletion,
    completedTopics,
    toggleTopicCompletion,
    completedAssignments,
    toggleAssignmentCompletion,
    getLabAssignmentCount,
    quizHistory,
    saveQuizResult,
    bookmarks,
    toggleBookmark,
    isBookmarked,
    notes,
    saveNote,
    deleteNote,
    getCourseProgress,
    dailyGoals,
    toggleGoal,
    addCustomGoal,
    removeGoal,
    lastVisited,
    markCourseVisited,
    recentActions,
    searchQuery,
    setSearchQuery,
    activeTheoryCourses,
    activeLabCourses,
    overallStats,
  };

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
}

export function useLearning() {
  const context = useContext(LearningContext);
  if (!context) {
    throw new Error('useLearning must be used inside LearningProvider');
  }
  return context;
}
