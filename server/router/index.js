import Router from "koa-router";
import { getTasks, addTask, updateTask, deleteTask} from "../controller/taskController.js";

const router = new Router( {prefix: '/api'});

router.get('/tasks', getTasks);
router.post('/tasks', addTask);
router.put('/tasks/:id', updateTask);
router.delete('/tasks/:id', deleteTask);

export function initRouter() {
    return router.routes();
}