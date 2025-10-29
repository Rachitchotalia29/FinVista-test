const { Task, statusOptions } = require('../models/Task');

const parseDueDate = (value) => {
  if (!value) return undefined;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const ensureValidStatus = (status) => !status || statusOptions.includes(status);

const buildTaskPayload = ({ title, description, status, dueDate }) => {
  const payload = {};

  if (title !== undefined) {
    payload.title = title;
  }

  if (description !== undefined) {
    payload.description = description;
  }

  if (status !== undefined) {
    payload.status = status;
  }

  if (dueDate !== undefined) {
    payload.dueDate = dueDate;
  }

  return payload;
};

exports.getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

exports.createTask = async (req, res, next) => {
  try {
    const { title, description = '', status, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Title is required.' });
    }

    if (!ensureValidStatus(status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    const parsedDueDate = parseDueDate(dueDate);
    if (parsedDueDate === null) {
      return res.status(400).json({ message: 'Invalid due date.' });
    }

    const payload = buildTaskPayload({
      title: title.trim(),
      description: description.trim(),
      status,
      dueDate: parsedDueDate,
    });

    const task = await Task.create(payload);

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const { title, description, status, dueDate } = req.body;
    const { id } = req.params;

    if (status !== undefined && !ensureValidStatus(status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    let parsedDueDate;
    if (dueDate !== undefined) {
      parsedDueDate = parseDueDate(dueDate);
      if (parsedDueDate === null) {
        return res.status(400).json({ message: 'Invalid due date.' });
      }
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }

    const payload = buildTaskPayload({
      title: title !== undefined ? title.trim() : undefined,
      description: description !== undefined ? description.trim() : undefined,
      status,
      dueDate: dueDate !== undefined ? parsedDueDate : undefined,
    });

    Object.assign(task, payload);

    const updatedTask = await task.save();

    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
