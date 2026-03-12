import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    name: { type: String, required: true },
    isCompleted: { type: Boolean, default: false },
},{
    timestamps: true
});

export default mongoose.model("Task", taskSchema);
