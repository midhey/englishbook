import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { TutorPage } from './pages/TutorPage';
import { About, ComingSoon, NotFound, Privacy } from './pages/StaticPages';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="test" element={<ComingSoon title="Тест уровня" />} />
        <Route path="course" element={<ComingSoon title="Курс" />} />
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
