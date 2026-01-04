export interface Task {
    id: number;
    title: string;
    completed: boolean;
    user_id: number;
    created_at?: string;
}

export interface TaskWithUser extends Task {
    user_name: string;
    user_email: string;
}