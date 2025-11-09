class Task {
    id: string;
    title: string;
    description: string;
    dueDate: Date;
    completed: boolean;

    constructor(id: string, title: string, description: string, dueDate: Date, completed: boolean = false) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.completed = completed;
    }

    markAsCompleted() {
        this.completed = true;
    }

    updateDetails(title: string, description: string, dueDate: Date) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
    }
}

export default Task;