import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api'; // Adjust the base URL as needed

export const fetchTasks = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/tasks`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching tasks: ' + error.message);
    }
};

export const createTask = async (taskData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/tasks`, taskData);
        return response.data;
    } catch (error) {
        throw new Error('Error creating task: ' + error.message);
    }
};

export const updateTask = async (taskId, taskData) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/tasks/${taskId}`, taskData);
        return response.data;
    } catch (error) {
        throw new Error('Error updating task: ' + error.message);
    }
};

export const deleteTask = async (taskId) => {
    try {
        await axios.delete(`${API_BASE_URL}/tasks/${taskId}`);
    } catch (error) {
        throw new Error('Error deleting task: ' + error.message);
    }
};