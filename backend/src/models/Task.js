const { Schema, model } = require('mongoose');

const statusOptions = ['pending', 'in-progress', 'completed'];

const TaskSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
    status: {
      type: String,
      enum: statusOptions,
      default: 'pending',
    },
    dueDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = {
  Task: model('Task', TaskSchema),
  statusOptions,
};
