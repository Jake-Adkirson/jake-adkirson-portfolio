import {BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import ResumeAchievement from './components/ResumeAchievement';
import ProjectWork from './components/ProjectWork';
import './App.css'

function App() {

  return (
    <div className="App">
      <BrowserRouter>
        <Header />
          <Routes>
            <Route path="/" element={<Navigate to="/home_page" />} />
            <Route path="/home_page" element={<HomePage />} />
            <Route path="/resume_achievements" element={<ResumeAchievement />} />
            <Route path="/project_work" element={<ProjectWork />} />
          </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App
