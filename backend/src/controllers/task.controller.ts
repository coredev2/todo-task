import { Response } from 'express';
import Task from '../models/Task.model';
import { ApiError } from '../utils/ApiError';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../types/express';
import { CreateTaskInput, UpdateTaskInput, TaskQueryInput } from '../validators/task.validator';

export const createTask = asyncHandler(async (req: AuthRequest, res: Response) => {
  const data = req.body as CreateTaskInput;
  const task = await Task.create({ ...data, user: req.userId });
  res.status(201).json(task);
});

export const getTasks = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { search, status, priority, page, limit } = req.query as unknown as TaskQueryInput;

  const filter: Record<string, unknown> = { user: req.userId };
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (search) filter.title = { $regex: search, $options: 'i' };

  const skip = (page - 1) * limit;

  const [tasks, total] = await Promise.all([
    Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Task.countDocuments(filter),
  ]);

  res.status(200).json({
    tasks,
    pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
  });
});

export const updateTask = asyncHandler(async (req: AuthRequest, res: Response) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.userId });
  if (!task) throw new ApiError(404, 'Task not found');

  const data = req.body as UpdateTaskInput;
  Object.assign(task, data);
  await task.save();

  res.status(200).json(task);
});

export const deleteTask = asyncHandler(async (req: AuthRequest, res: Response) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!task) throw new ApiError(404, 'Task not found');

  res.status(200).json({ message: 'Task deleted successfully' });
});