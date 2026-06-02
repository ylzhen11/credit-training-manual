import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import TermPage from './pages/TermPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f5f7fa]">
        <Header />
        <Sidebar />
        <main className="lg:ml-72 pt-16">
          <div className="p-4 lg:p-8 max-w-4xl">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/category/:categoryId" element={<CategoryPage />} />
              <Route path="/term/:termId" element={<TermPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}
