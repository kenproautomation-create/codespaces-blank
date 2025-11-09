export interface Task {
    id: string;
    title: string;
    description: string;
    dueDate: Date;
    completed: boolean;
}

export interface Project {
    id: string;
    name: string;
    description: string;
    tasks: Task[];
}

export interface User {
    id: string;
    username: string;
    email: string;
    password: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}