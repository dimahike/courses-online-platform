import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import {
  pauseVideo,
  stopVideo,
  setCurrentVideo,
} from '../../store/slices/coursesSlice';
import type { Course } from '../../types';
import './VideoPlayer.css';

interface VideoPlayerProps {
  course: Course | null;
  isOpen: boolean;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ course, isOpen }) => {
  const dispatch = useAppDispatch();
  const { currentVideo } = useAppSelector((state) => state.courses);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (isOpen && course && videoRef.current) {
      setIsLoading(true);
      setHasError(false);
      videoRef.current.load();
    }
  }, [isOpen, course]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedData = () => {
      console.log('Loaded data: ', video.duration);
      setIsLoading(false);
      setDuration(video.duration);
    };

    const handleError = () => {
      setIsLoading(false);
      setHasError(true);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
    };

    const handleVolumeChange = () => {
      setVolume(video.volume);
    };

    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('error', handleError);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('volumechange', handleVolumeChange);
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('error', handleError);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('volumechange', handleVolumeChange);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [videoRef.current]);

  const handlePlay = useCallback(() => {
    if (videoRef.current && course) {
      videoRef.current.play();
      dispatch(setCurrentVideo({ courseId: course.id, isPlaying: true }));
    }
  }, [course, dispatch]);

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      dispatch(pauseVideo());
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const newTime = (parseFloat(e.target.value) / 100) * duration;
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const newVolume = parseFloat(e.target.value) / 100;
      videoRef.current.volume = newVolume;
      setVolume(newVolume);
    }
  };

  const toggleFullscreen = () => {
    const videoContainer = document.querySelector('.video-player-modal');
    if (!document.fullscreenElement && videoContainer) {
      videoContainer.requestFullscreen();
    } else if (document.fullscreenElement) {
      document.exitFullscreen();
    }
  };

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    dispatch(stopVideo());
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (currentVideo.isPlaying) {
      handlePlay();
    }
  }, [currentVideo.isPlaying, handlePlay]);

  if (!isOpen || !course) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  return (
    <div className="video-player-backdrop" onClick={handleBackdropClick}>
      <div className={`video-player-modal ${isFullscreen ? 'fullscreen' : ''}`}>
        <div className="video-player-header">
          <h3>{course.title}</h3>
          <button className="close-btn" onClick={handleClose}>
            ×
          </button>
        </div>

        <div className="video-container">
          {isLoading && (
            <div className="video-loading">
              <div className="loading-spinner"></div>
              <p>Loading video...</p>
            </div>
          )}

          {hasError && (
            <div className="video-error">
              <p>Error loading video. Please try again later.</p>
            </div>
          )}

          <video
            ref={videoRef}
            className="video-player"
            controls={false}
            preload="metadata"
            onLoadedData={() => setIsLoading(false)}
            onError={() => setHasError(true)}
          >
            <source src={course.videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {!isLoading && !hasError && (
            <div className="video-controls">
              <div className="progress-container">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={duration ? (currentTime / duration) * 100 : 0}
                  onChange={handleSeek}
                  className="progress-bar"
                />
              </div>

              <div className="controls-row">
                <div className="left-controls">
                  {currentVideo.isPlaying ? (
                    <button
                      className="control-btn"
                      onClick={handlePause}
                      aria-label="Pause"
                    >
                      ⏸️
                    </button>
                  ) : (
                    <button
                      className="control-btn"
                      onClick={handlePlay}
                      aria-label="Play"
                    >
                      ▶️
                    </button>
                  )}

                  <div className="volume-control">
                    <span className="volume-icon">🔊</span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume * 100}
                      onChange={handleVolumeChange}
                      className="volume-bar"
                    />
                  </div>

                  <div className="time-display">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </div>
                </div>

                <div className="right-controls">
                  <button className="control-btn" onClick={toggleFullscreen}>
                    ⛶
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
