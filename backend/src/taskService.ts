import { pool } from "./db";
import { Task, TaskWithUser } from "./types";

export async function getAllTasks(): Promise<TaskWithUser[]> {
    const result = await pool.query<TaskWithUser>(`
        SELECT
            t.id,
            t.title,
            t.completed,
            u.name AS user_name,
            u.email AS user_email
        FROM tasks t
        JOIN users u ON u.id = t.user_id
        ORDER BY t.id;
        `);
    return result.rows;
}

export async function createTask(title: string, user_id: number): Promise<Task>{
    const result = await pool.query<Task>(
        `
        INSERT INTO tasks (title, user_id)
        VALUES ($1, $2)
        RETURNING id, title, completed, user_id;
        `,
    [title, user_id]
    );
    return result.rows[0];
}

export async function updateTask(id: number, completed: boolean): Promise<Task | null>{
    const result = await pool.query<Task>(
        `
        UPDATE tasks
        SET completed = $1
        WHERE id = $2
        RETURNING id, title, completed, user_id;
        `,
        [completed, id]
    );
    if(result.rowCount === 0){
        return null;
    }
    return result.rows[0];
}

export async function deleteTask(id: number): Promise<boolean>{
    const result = await pool.query<Task>(
        `
        DELETE FROM tasks
        WHERE id = $1
        RETURNING id;
        `,
        [id]
    );
    return (result.rowCount ?? 0) > 0;
}