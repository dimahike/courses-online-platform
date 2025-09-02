import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import {
  fetchCoursesStart,
  fetchCoursesSuccess,
  fetchCoursesFailure,
  purchaseCourse,
} from '../../store/slices/coursesSlice';
import { fetchCourses, handlePurchase } from '../../api/mockApi';
import CourseCard from './CourseCard';
import './Course.css';

interface CourseListProps {
  onLoginRequired: () => void;
}

const CourseList: React.FC<CourseListProps> = ({ onLoginRequired }) => {
  const dispatch = useAppDispatch();
  const { courses, purchasedCourses, isLoading, error } = useAppSelector(
    (state) => state.courses
  );
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const [purchaseLoading, setPurchaseLoading] = useState<string | null>(null);
  const [purchaseMessage, setPurchaseMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const loadCourses = useCallback(async () => {
    dispatch(fetchCoursesStart());
    try {
      const coursesData = await fetchCourses();
      dispatch(fetchCoursesSuccess(coursesData));
    } catch (err) {
      dispatch(
        fetchCoursesFailure(
          err instanceof Error ? err.message : 'Failed to load courses'
        )
      );
    }
  }, [dispatch]);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCoursePurchase = async (courseId: string) => {
    if (!isAuthenticated) {
      onLoginRequired();
      return;
    }

    setPurchaseLoading(courseId);
    setPurchaseMessage(null);

    try {
      const result = await handlePurchase(courseId);

      if (result.success) {
        dispatch(purchaseCourse(courseId));
        setPurchaseMessage({ type: 'success', text: result.message });
      } else {
        setPurchaseMessage({ type: 'error', text: result.message });
      }
    } catch (err) {
      setPurchaseMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Purchase failed',
      });
    } finally {
      setPurchaseLoading(null);

      // Clear any existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // Clear message after 3 seconds
      timeoutRef.current = setTimeout(() => {
        setPurchaseMessage(null);
      }, 3000);
    }
  };

  if (isLoading && courses.length === 0) {
    return (
      <div className="courses-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading courses...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="courses-container">
        <div className="error-state">
          <p>Error loading courses: {error}</p>
          <button onClick={loadCourses} className="btn btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="courses-container">
      <div className="courses-header">
        <h1>Available Courses</h1>
        <p>
          Discover and learn new skills with our comprehensive course library
        </p>
      </div>

      {purchaseMessage && (
        <div className={`purchase-message ${purchaseMessage.type}`}>
          {purchaseMessage.text}
        </div>
      )}

      <div className="courses-grid">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onPurchase={handleCoursePurchase}
            isPurchased={purchasedCourses.includes(course.id)}
            isAuthenticated={isAuthenticated}
            onLoginRequired={onLoginRequired}
          />
        ))}
      </div>

      {purchaseLoading && (
        <div className="purchase-loading-overlay">
          <div className="loading-spinner"></div>
          <p>Processing purchase...</p>
        </div>
      )}
    </div>
  );
};

export default CourseList;
