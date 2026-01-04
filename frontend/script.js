const API_URL = "http://localhost:3000";

async function loadTasks() {
    try{
        const response = await fetch(`${API_URL}/tasks`);
        const tasks = await response.json();

        const list = document.getElementById("task-list");
        list.innerHTML = "";

        tasks.forEach(task => {
            const li = document.createElement("li");
            li.textContent = `${task.title} - ${task.user_name}`;
            list.appendChild(li);
        });
    }catch(error){
        console.error("Error cargando tareas", error);
    }  
}

async function createTask(title, userId){
    try {
        await fetch(`${API_URL}/tasks`,{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                title: title,
                user_id: userId,
            }),
        });
    await loadTasks();
    }catch(error){
    console.error("Error creando tarea", error);
    }
}

const form = document.getElementById("task-form");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const titleInput = document.getElementById("task-title");
    const userInput = document.getElementById("task-user");

    const title = titleInput.value.trim();
    const userId = Number(userInput.value);

    if(!title || Number.isNaN(userId)){
        return;
    }

    await createTask(title, userId);

    titleInput.value = "";
    userInput.value = "";
});

loadTasks();