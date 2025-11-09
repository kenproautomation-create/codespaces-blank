import { Task } from '../models/task';
import { getTasksFromDatabase, createTaskInDatabase, updateTaskInDatabase, deleteTaskFromDatabase } from '../repositories/taskRepository';

export const getAllTasks = async (): Promise<Task[]> => {
    try {
        const tasks = await getTasksFromDatabase();
        return tasks;
    } catch (error) {
        throw new Error('Error fetching tasks: ' + error.message);
    }
};

export const createTask = async (taskData: Task): Promise<Task> => {
    try {
        const newTask = await createTaskInDatabase(taskData);
        return newTask;
    } catch (error) {
        throw new Error('Error creating task: ' + error.message);
    }
};

export const updateTask = async (taskId: string, taskData: Partial<Task>): Promise<Task> => {
    try {
        const updatedTask = await updateTaskInDatabase(taskId, taskData);
        return updatedTask;
    } catch (error) {
        throw new Error('Error updating task: ' + error.message);
    }
};

export const deleteTask = async (taskId: string): Promise<void> => {
    try {
        await deleteTaskFromDatabase(taskId);
    } catch (error) {
        throw new Error('Error deleting task: ' + error.message);
    }
};