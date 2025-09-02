import { useState } from 'react';
import './App.css';

import Header from './components/Header/Header';
import AuthModal from './components/Auth/AuthModal';
import CourseList from './components/Course/CourseList';
import VideoPlayer from './components/VideoPlayer/VideoPlayer';

import { useAppSelector } from './hooks/redux';

function App() {
  const { courses, currentVideo } = useAppSelector((state) => state.courses);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const currentCourse = courses.find(
    (course) => course.id === currentVideo.courseId
  );

  const handleLoginClick = () => {
    setAuthMode('login');
    setIsAuthModalOpen(true);
  };

  const handleRegisterClick = () => {
    setAuthMode('register');
    setIsAuthModalOpen(true);
  };

  const handleCloseAuth = () => {
    setIsAuthModalOpen(false);
  };

  const handleLoginRequired = () => {
    setAuthMode('login');
    setIsAuthModalOpen(true);
  };

  const handleCloseVideo = () => {
    // Video player will handle the Redux state update
  };

  return (
    <div className="app">
      <Header
        onLoginClick={handleLoginClick}
        onRegisterClick={handleRegisterClick}
      />
      <main className="main-content">
        <CourseList onLoginRequired={handleLoginRequired} />
      </main>

      <VideoPlayer
        course={currentCourse || null}
        isOpen={!!currentVideo.courseId}
        onClose={handleCloseVideo}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={handleCloseAuth}
        initialMode={authMode}
      />
    </div>
  );
}

export default App;
