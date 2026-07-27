import { Router } from 'express';
import { protect } from '../middleware/auth.middleware';
import { validate, validateQuery } from '../middleware/validate.middleware';
import { createTaskSchema, updateTaskSchema, taskQuerySchema } from '../validators/task.validator';
import { createTask, getTasks, updateTask, deleteTask } from '../controllers/task.controller';

const router = Router();

router.use(protect); // all task routes require auth

router.post('/', validate(createTaskSchema), createTask);
router.get('/', validateQuery(taskQuerySchema), getTasks);
router.patch('/:id', validate(updateTaskSchema), updateTask);
router.delete('/:id', deleteTask);

export default router;