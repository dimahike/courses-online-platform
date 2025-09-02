export interface Course {
    id: string;
    title: string;
    description: string;
    videoUrl: string;
    posterUrl: string;
    price: number;
}

export interface CoursesState {
    courses: Course[];
    purchasedCourses: string[];
    currentVideo: {
        courseId: string | null;
        isPlaying: boolean;
    };
    isLoading: boolean;
    error: string | null;
}
export interface User {
    id: string;
    email: string;
    password: string;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}

export interface LoginFormData {
    email: string;
    password: string;
}

export interface RegisterFormData {
    email: string;
    password: string;
    confirmPassword: string;
}

export interface ValidationErrors {
    email?: string;
    password?: string;
    confirmPassword?: string;
}

export interface PurchaseResult {
    success: boolean;
    message: string;
    courseId?: string;
}
