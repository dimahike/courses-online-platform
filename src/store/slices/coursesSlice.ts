import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CoursesState, Course } from '../../types';

const getPurchasedCourses = (): string[] => {
    const stored = localStorage.getItem('purchasedCourses');
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch {
            localStorage.removeItem('purchasedCourses');
        }
    }
    return [];
};

const initialState: CoursesState = {
    courses: [],
    purchasedCourses: getPurchasedCourses(),
    currentVideo: {
        courseId: null,
        isPlaying: false,
    },
    isLoading: false,
    error: null,
};

const coursesSlice = createSlice({
    name: 'courses',
    initialState,
    reducers: {
        fetchCoursesStart: (state) => {
            state.isLoading = true;
            state.error = null;
        },
        fetchCoursesSuccess: (state, action: PayloadAction<Course[]>) => {
            state.courses = action.payload;
            state.isLoading = false;
            state.error = null;
        },
        fetchCoursesFailure: (state, action: PayloadAction<string>) => {
            state.isLoading = false;
            state.error = action.payload;
        },
        purchaseCourse: (state, action: PayloadAction<string>) => {
            if (!state.purchasedCourses.includes(action.payload)) {
                state.purchasedCourses.push(action.payload);
                localStorage.setItem('purchasedCourses', JSON.stringify(state.purchasedCourses));
            }
        },
        setCurrentVideo: (state, action: PayloadAction<{ courseId: string | null; isPlaying: boolean }>) => {
            state.currentVideo = action.payload;
        },
        playVideo: (state, action: PayloadAction<string>) => {
            state.currentVideo.courseId = action.payload;
            state.currentVideo.isPlaying = true;
        },
        pauseVideo: (state) => {
            state.currentVideo.isPlaying = false;
        },
        stopVideo: (state) => {
            state.currentVideo.courseId = null;
            state.currentVideo.isPlaying = false;
        },
        clearError: (state) => {
            state.error = null;
        },
    },
});

export const {
    fetchCoursesStart,
    fetchCoursesSuccess,
    fetchCoursesFailure,
    purchaseCourse,
    setCurrentVideo,
    playVideo,
    pauseVideo,
    stopVideo,
    clearError,
} = coursesSlice.actions;

export default coursesSlice.reducer;
