import React from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { playVideo } from '../../store/slices/coursesSlice';
import type { Course } from '../../types';
import './Course.css';

interface CourseCardProps {
  course: Course;
  onPurchase: (courseId: string) => void;
  isPurchased: boolean;
  isAuthenticated: boolean;
  onLoginRequired: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({
  course,
  onPurchase,
  isPurchased,
  isAuthenticated,
  onLoginRequired,
}) => {
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.courses);

  const handlePlayVideo = () => {
    if (!isAuthenticated) {
      onLoginRequired();
      return;
    }

    if (isPurchased) {
      dispatch(playVideo(course.id));
    }
  };

  const handlePurchase = () => {
    if (!isAuthenticated) {
      onLoginRequired();
      return;
    }
    onPurchase(course.id);
  };

  return (
    <div className="course-card">
      <div className="course-card-header">
        <div
          className="course-thumbnail"
          onClick={handlePlayVideo}
          style={{
            cursor: isPurchased && isAuthenticated ? 'pointer' : 'default',
          }}
        >
          <img
            className="course-preview-image"
            src={course.posterUrl}
            alt={course.title}
          />
          <div className="play-overlay">
            {isPurchased && isAuthenticated ? (
              <div className="play-button">▶</div>
            ) : (
              <div className="locked-overlay">
                <div className="lock-icon">🔒</div>
                <span>Preview</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="course-card-body">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-description">{course.description}</p>

        <div className="course-card-footer">
          <div className="course-price">${course.price}</div>

          {isPurchased ? (
            <button
              className="btn btn-success purchased-btn"
              onClick={handlePlayVideo}
              disabled={!isAuthenticated}
            >
              {isAuthenticated ? 'Watch Now' : 'Login to Watch'}
            </button>
          ) : (
            <button
              className="btn btn-primary purchase-btn"
              onClick={handlePurchase}
              disabled={isLoading}
            >
              {isLoading ? 'Processing...' : 'Buy Course'}
            </button>
          )}
        </div>
      </div>

      {isPurchased && (
        <div className="purchased-badge">
          <span>✓ Purchased</span>
        </div>
      )}
    </div>
  );
};

export default CourseCard;
