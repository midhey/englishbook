import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { TutorPage } from './pages/TutorPage';
import { About, ComingSoon, NotFound, Privacy } from './pages/StaticPages';
import { PlacementTest } from './pages/PlacementTest';
import { PlacementResultPage } from './pages/PlacementResultPage';
import { CoursePage } from './pages/CoursePage';
import { LessonPage } from './pages/LessonPage';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="test" element={<PlacementTest />} />
        <Route path="test/result" element={<PlacementResultPage />} />
        <Route path="course" element={<CoursePage />} />
        <Route path="lesson/:id" element={<LessonPage />} />
        <Route path="vocab" element={<ComingSoon title="Словарь" />} />
        <Route path="progress" element={<ComingSoon title="Прогресс" />} />
        <Route path="tutor" element={<TutorPage />} />
        <Route path="about" element={<About />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
