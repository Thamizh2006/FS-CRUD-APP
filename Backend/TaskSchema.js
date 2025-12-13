import { Schema, model } from "mongoose";

const taskSchema = new Schema({
  email: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
});

export default model("Task", taskSchema);
