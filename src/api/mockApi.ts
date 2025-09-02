import type { Course, User, PurchaseResult } from '../types';

// Mock courses data
const mockCourses: Course[] = [
    {
        id: '1',
        title: 'React Fundamentals',
        description: 'Learn the basics of React including components, props, and state management.',
        videoUrl: 'http://media.w3.org/2010/05/sintel/trailer.mp4',
        posterUrl: 'https://assets.codepen.io/32795/poster.png',
        price: 99.99,
    },
    {
        id: '2',
        title: 'TypeScript Mastery',
        description: 'Master TypeScript from basics to advanced concepts and patterns.',
        videoUrl: 'http://media.w3.org/2010/05/sintel/trailer.mp4',
        posterUrl: 'https://assets.codepen.io/32795/poster.png',
        price: 149.99,
    },
    {
        id: '3',
        title: 'Redux Toolkit Deep Dive',
        description: 'Complete guide to state management with Redux Toolkit and best practices.',
        videoUrl: 'http://media.w3.org/2010/05/sintel/trailer.mp4',
        posterUrl: 'https://assets.codepen.io/32795/poster.png',
        price: 129.99,
    },
    {
        id: '4',
        title: 'Modern CSS & Responsive Design',
        description: 'Learn modern CSS techniques, Flexbox, Grid, and responsive design principles.',
        videoUrl: 'http://media.w3.org/2010/05/sintel/trailer.mp4',
        posterUrl: 'https://assets.codepen.io/32795/poster.png',
        price: 79.99,
    },
    {
        id: '5',
        title: 'Node.js Backend Development',
        description: 'Build scalable backend applications with Node.js, Express, and MongoDB.',
        videoUrl: 'http://media.w3.org/2010/05/sintel/trailer.mp4',
        posterUrl: 'https://assets.codepen.io/32795/poster.png',
        price: 199.99,
    },
    {
        id: '6',
        title: 'JavaScript Advanced Concepts',
        description: 'Deep dive into closures, prototypes, async programming, and ES6+ features.',
        videoUrl: 'http://media.w3.org/2010/05/sintel/trailer.mp4',
        posterUrl: 'https://assets.codepen.io/32795/poster.png',
        price: 119.99,
    },
];

// Mock registered users (for demo purposes)
const mockUsers: User[] = [
    {
        id: '1',
        email: 'demo@example.com',
        password: 'Demo123!',
    },
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API functions
export const fetchCourses = async (): Promise<Course[]> => {
    await delay(800); // Simulate network delay
    return [...mockCourses];
};

export const handlePurchase = async (courseId: string): Promise<PurchaseResult> => {
    await delay(1000); // Simulate payment processing

    // Simulate random success/failure for demo purposes
    const isSuccess = Math.random() > 0.1; // 90% success rate

    if (isSuccess) {
        return {
            success: true,
            message: 'Course purchased successfully!',
            courseId,
        };
    } else {
        return {
            success: false,
            message: 'Payment failed. Please try again.',
        };
    }
};

export const loginUser = async (email: string, password: string): Promise<User> => {
    await delay(500);

    const user = mockUsers.find(u => u.email === email && u.password === password);

    if (user) {
        return user;
    } else {
        throw new Error('Invalid email or password');
    }
};

export const registerUser = async (email: string, password: string): Promise<User> => {
    await delay(500);

    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === email);
    if (existingUser) {
        throw new Error('User with this email already exists');
    }

    // Create new user
    const newUser: User = {
        id: Date.now().toString(),
        email,
        password,
    };

    mockUsers.push(newUser);
    return newUser;
};
