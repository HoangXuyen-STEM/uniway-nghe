import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom';
import { loadResult } from './utils/scoring';

const Home = lazy(() => import('./pages/Home'));
const Quiz = lazy(() => import('./pages/Quiz'));
const Results = lazy(() => import('./pages/Results'));
const Majors = lazy(() => import('./pages/Majors'));
const MajorDetail = lazy(() => import('./pages/MajorDetail'));
const About = lazy(() => import('./pages/About'));

const Loading = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="flex flex-col items-center gap-3">
      <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      <p className="text-sm font-semibold text-slate-500">Đang tải...</p>
    </div>
  </div>
);

function ResultsRoute() {
  // Do not fetch the results bundle (including catalogue/chart code) if this
  // browser has not completed the quiz yet.
  return loadResult() ? <Results /> : <Navigate to="/quiz" replace />;
}

function App() {
  return (
    <Router>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/results" element={<ResultsRoute />} />
          <Route path="/majors" element={<Majors />} />
          <Route path="/majors/:id" element={<MajorDetail />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
