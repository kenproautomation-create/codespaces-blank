export class TasksController {
    private taskService: any; // Replace 'any' with the actual type of your task service

    constructor(taskService: any) { // Replace 'any' with the actual type of your task service
        this.taskService = taskService;
    }

    public async createTask(req: any, res: any): Promise<void> {
        try {
            const taskData = req.body;
            const newTask = await this.taskService.createTask(taskData);
            res.status(201).json(newTask);
        } catch (error) {
            res.status(500).json({ message: 'Error creating task', error });
        }
    }

    public async updateTask(req: any, res: any): Promise<void> {
        try {
            const taskId = req.params.id;
            const taskData = req.body;
            const updatedTask = await this.taskService.updateTask(taskId, taskData);
            if (updatedTask) {
                res.status(200).json(updatedTask);
            } else {
                res.status(404).json({ message: 'Task not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error updating task', error });
        }
    }

    public async deleteTask(req: any, res: any): Promise<void> {
        try {
            const taskId = req.params.id;
            const deleted = await this.taskService.deleteTask(taskId);
            if (deleted) {
                res.status(204).send();
            } else {
                res.status(404).json({ message: 'Task not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error deleting task', error });
        }
    }

    public async getTasks(req: any, res: any): Promise<void> {
        try {
            const tasks = await this.taskService.getTasks();
            res.status(200).json(tasks);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving tasks', error });
        }
    }

    public async getTaskById(req: any, res: any): Promise<void> {
        try {
            const taskId = req.params.id;
            const task = await this.taskService.getTaskById(taskId);
            if (task) {
                res.status(200).json(task);
            } else {
                res.status(404).json({ message: 'Task not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving task', error });
        }
    }
}