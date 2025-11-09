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
    name: string;
    email: string;
}

export interface ApiResponse<T> {
    data: T;
    message: string;
    success: boolean;
}