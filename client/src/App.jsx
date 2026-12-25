import { Component, Suspense, lazy } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import DashboardPage from './pages/DashboardPage';
import SubjectsPage from './pages/SubjectsPage';
import SubjectDetailPage from './pages/SubjectDetailPage';
import NotFoundPage from './pages/NotFoundPage';

// Lazy-load heavy feature pages to keep initial bundle fast and split cleanly
const LessonPage = lazy(() => import('./pages/LessonPage'));
const LabsPage = lazy(() => import('./pages/LabsPage'));
const LabWorkbenchPage = lazy(() => import('./pages/LabWorkbenchPage'));
const CodeLabPage = lazy(() => import('./pages/CodeLabPage'));
const ExamPrepPage = lazy(() => import('./pages/ExamPrepPage'));
const NotesPage = lazy(() => import('./pages/NotesPage'));
const SyllabusOverviewPage = lazy(() => import('./pages/SyllabusOverviewPage'));
const SetupStatusPage = lazy(() => import('./pages/SetupStatusPage'));
const AuthPage = lazy(() => import('./pages/AuthPage'));

function RouteLoader() {
  return (
    <div className="page-container" style={{ padding: '3rem 1.5rem', textAlign: 'center' }}>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>Loading module…</p>
    </div>
  );
}

class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'Unable to load this module.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="page-container" style={{ padding: '3rem 1.5rem', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>Module failed to load</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.92rem' }}>
            {this.state.message}
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function RoutedViews() {
  const { pathname } = useLocation();
  return (
    <RouteErrorBoundary key={pathname}>
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/subjects" element={<SubjectsPage />} />
          <Route path="/subjects/:code" element={<SubjectDetailPage />} />
          <Route path="/learn/:code" element={<Navigate to="1/1" replace />} />
          <Route path="/learn/:code/:unit/:topic" element={<LessonPage />} />
          <Route path="/code-lab" element={<CodeLabPage />} />
          <Route path="/labs" element={<LabsPage />} />
          <Route path="/labs/:code" element={<Navigate to="1" replace />} />
          <Route path="/labs/:code/:num" element={<LabWorkbenchPage />} />
          <Route path="/exam-prep" element={<ExamPrepPage />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/syllabus-structure" element={<SyllabusOverviewPage />} />
          <Route path="/setup" element={<SetupStatusPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </RouteErrorBoundary>
  );
}

/**
 * Root application shell (v1.0 – All 10 Phases Complete).
 */
export default function App() {
  return (
    <AppLayout>
      <RoutedViews />
    </AppLayout>
  );
}
