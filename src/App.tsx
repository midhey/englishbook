import { lazy, Suspense, type ReactNode } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About, NotFound, Privacy } from './pages/StaticPages';
import { TutorPage } from './pages/TutorPage';

// Тяжёлые разделы (курс, тест, словарь) грузятся отдельными чанками только когда нужны
const PlacementTest = lazy(() => import('./pages/PlacementTest').then(m => ({ default: m.PlacementTest })));
const PlacementResultPage = lazy(() => import('./pages/PlacementResultPage').then(m => ({ default: m.PlacementResultPage })));
const CoursePage = lazy(() => import('./pages/CoursePage').then(m => ({ default: m.CoursePage })));
const VocabPage = lazy(() => import('./pages/VocabPage').then(m => ({ default: m.VocabPage })));
const ProgressPage = lazy(() => import('./pages/ProgressPage').then(m => ({ default: m.ProgressPage })));
const CertificatePage = lazy(() => import('./pages/CertificatePage').then(m => ({ default: m.CertificatePage })));
const ItPage = lazy(() => import('./pages/ItPage').then(m => ({ default: m.ItPage })));
const LessonPage = lazy(() => import('./pages/LessonPage').then(m => ({ default: m.LessonPage })));

function Loading({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="container page" aria-busy="true">
          <p className="muted">Загрузка…</p>
        </div>
      }
    >
      {children}
    </Suspense>
  );
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="test" element={<Loading><PlacementTest /></Loading>} />
        <Route path="test/result" element={<Loading><PlacementResultPage /></Loading>} />
        <Route path="course" element={<Loading><CoursePage /></Loading>} />
        <Route path="it" element={<Loading><ItPage /></Loading>} />
        <Route path="lesson/:id" element={<Loading><LessonPage /></Loading>} />
        <Route path="vocab" element={<Loading><VocabPage /></Loading>} />
        <Route path="progress" element={<Loading><ProgressPage /></Loading>} />
        <Route path="certificate/:level" element={<Loading><CertificatePage /></Loading>} />
        <Route path="tutor" element={<TutorPage />} />
        <Route path="about" element={<About />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
