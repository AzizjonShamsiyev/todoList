import Task from '../models/Task.js';

// get
async function getTasks(ctx) {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 }).lean();
        ctx.body = {success: true, data: tasks};
    } catch (error) {
        ctx.status = 500;
        ctx.body = { success: false, message: "Failed to fetch tasks" };
    }
}

//post
async function addTask(ctx) {
    try {
        const { name } = ctx.request.body;
        if (!name) {
            ctx.status = 400;
            ctx.body = { success: false, message: "Task name is required" };
            return;
        }
        const newTask = new Task({ name });
        const savedTask = await newTask.save();

        ctx.body = { success: true, data: savedTask };
    } catch (error) {
        ctx.status = 500;
        ctx.body = { success: false, message: "Error creating task" };
    }
}

//put
async function updateTask(ctx) {
    try {
        const { id } = ctx.params;
        const { isCompleted } = ctx.request.body;
        const updatedTask = await Task.findByIdAndUpdate(
            id,
            { isCompleted },
            { new: true }
        );
        if (!updatedTask) {
            ctx.status = 404;
            ctx.body = { success: false, message: "Task not found" };
            return;
        }
        ctx.body = { success: true, data: updatedTask };
    } catch (error) {
        ctx.status = 500;
        ctx.body = { success: false, message: "Failed to update task" };
    }
}

//delete
async function deleteTask(ctx) {
    try {
        const { id } = ctx.params;
        const deletedTask = await Task.findByIdAndDelete(id);
        if (!deletedTask) {
            ctx.status = 404;
            ctx.body = { success: false, message: "Task not found" };
            return;
        }
        ctx.body = { success: true, message: "Task deleted successfully" };
    } catch (error) {
        ctx.status = 500;
        ctx.body = { success: false, message: "Failed to delete task" };
    }
}

// exports
export { getTasks, addTask, updateTask, deleteTask };
