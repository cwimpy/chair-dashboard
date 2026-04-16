import { Routes, Route } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Overview } from '@/pages/Overview';
import { SectionsPage } from '@/pages/SectionsPage';
import { FacultyPage } from '@/pages/FacultyPage';
import { DataPage } from '@/pages/DataPage';

export default function App() {
  return (
    <div className="app-bg min-h-screen bg-surface text-ink">
      <Header />
      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/sections" element={<SectionsPage />} />
          <Route path="/faculty" element={<FacultyPage />} />
          <Route path="/data" element={<DataPage />} />
        </Routes>
      </main>
      <footer className="relative z-10 mt-24 border-t border-hairline bg-white">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded bg-navy-mesh flex items-center justify-center">
              <span className="text-white font-bold text-xs tracking-tight">A</span>
            </div>
            <span className="text-sm text-muted">
              Academic Operations <span className="text-ink font-semibold">Dashboard</span> · Internal POC
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="kicker">v0.1.0</span>
            <span className="kicker">Arkansas State University</span>
            <span className="kicker">&copy; {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
