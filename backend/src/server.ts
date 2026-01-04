import express from "express";
import { getAllTasks, createTask, updateTask, deleteTask} from "./taskService";
import { Request, Response} from "express";
import { CreateTaskDTO, updateTaskDTO } from "./dtos";
import cors from "cors";


const app = express();
app.use(express.json());
app.use(cors({origin: ["http://localhost:5500", "http://127.0.0.1:5500"]}));

app.get("/tasks", async (_req, res) => {
    try {
        const tasks = await getAllTasks();
        res.json(tasks);
    }catch(error){
        console.log(error);
        res.status(500).json({error: "Error obteniendo tareas"});
    }
});

app.post("/tasks", 
    async (req: Request<{}, {}, CreateTaskDTO>, res: Response) => {
    const { title, user_id } = req.body;

    if (!title || !user_id){
        return res.status(400).json({
            error: "title y user_id son obligatorios",
        })
    }
    try{
        const newTask = await createTask(title, user_id);
        res.status(201).json(newTask);
    }catch (error) {
        console.error(error);
        res.status(500).json({error: "Error creando la tarea"});
    }
});

app.put("/tasks/:id", 
    async (req: Request<{ id: string}, {}, updateTaskDTO>, res: Response) => {
    const id = Number(req.params.id);
    const {completed } = req.body;

    if (Number.isNaN(id)){
        return res.status(400).json({ error: "id inválida" });
    }
    if (typeof completed !== "boolean"){
        return res.status(400).json({ error: "completed debe ser boolean"});
    }
    try {
        const updated = await updateTask(id, completed);
        if (!updated){
            return res.status(404).json({error: "Tarea no encontrada"});
        }
        res.json(updated);
    }catch(error){
        console.error(error);
        res.status(500).json({error: "Error actualizando la tarea"});
    }
});

app.delete("/tasks/:id", async (req, res) => {
    const id = Number(req.params.id);
    if(Number.isNaN(id)){
        return res.status(400).json({ error: "id inválida"});
    }

    try {
        const deleted = await deleteTask(id);
        if(!deleted) {
            return res.status(404).json({error: "Tarea no encontrada"});
        }
        res.json({ message: "Tarea eliminada"});
    }catch(error){
        console.error(error);
        res.status(500).json({error: "Error eliminando la tarea"});
    }
});

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
});