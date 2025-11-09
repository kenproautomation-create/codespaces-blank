import { Router } from 'express';
import TasksController from '../controllers/tasksController';

const router = Router();
const tasksController = new TasksController();

router.get('/tasks', tasksController.getAllTasks.bind(tasksController));
router.post('/tasks', tasksController.createTask.bind(tasksController));
router.put('/tasks/:id', tasksController.updateTask.bind(tasksController));
router.delete('/tasks/:id', tasksController.deleteTask.bind(tasksController));

export default router;