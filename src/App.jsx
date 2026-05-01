import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';

import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Settings from './pages/Setting';

import { ThemeProvider } from './context/ThemeContext';
import { TaskProvider } from './context/TaskContext';
import { TimerProvider } from './context/TimerContext';

import './App.css';

function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <TimerProvider>
          <Router>
            <div className="app">
              <Navbar />

              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </div>
          </Router>
        </TimerProvider>
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;