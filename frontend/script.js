const API_URL = "http://localhost:3000";
const statusEl = document.getElementById("status");
const errorEl = document.getElementById("error");

function setStatus(msg){
    if (statusEl) statusEl.textContent = msg;
}

function setError(msg){
    if(errorEl) errorEl.textContent = msg;
}

function clearError(){
    setError("");
}

async function loadTasks() {
    const list = document.getElementById("task-list");
    if(!list)return;

    try{
        clearError();
        setStatus("Cargando tareas...");
        
        const response = await fetch(`${API_URL}/tasks`);
        if(!response.ok){
            throw new Error(`HTTP ${response.status}`);
        }
        const tasks = await response.json();

        list.innerHTML = "";

        tasks.forEach(task => list.appendChild(renderTask(task)));

        setStatus(`Tareas cargadas: ${tasks.lenght}`);
    }catch(error){
        console.error("Error cargando tareas", error);
        setStatus("");
        setError("No se pudieron cargar las tareas, revisar backend.")
    }  
}

function renderTask(task){
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(task.completed);

    const span = document.createElement("span");
    span.textContent = `${task.title}${task.user_name ? " — " + task.user_name : ""}`;

    if(task.completed){
        span.style.textDecoration = "line-trough";
    }

    checkbox.addEventListener("change", async () => {
        checkbox.disabled = true;

        await updateTask(task.id, checkbox.checked);

        await loadTasks();

        checkbox.disabled = false;
    });
    
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Eliminar";
    deleteBtn.style.marginLeft = "10px";

    deleteBtn.addEventListener("click", async () => {
    deleteBtn.disabled = true;

    await deleteTask(task.id);
    await loadTasks();
  });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    return li;
}

async function updateTask(taskId, completed){
    try{
        await fetch(`${API_URL}/tasks/${taskId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify({completed}),
        });
        
    }catch(error){
        console.error("Error actualizando tarea", error);
    }
}

async function createTask(title, userId){
    try {
        await fetch(`${API_URL}/tasks`,{
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify({ title: title, user_id: userId }),
        });
    await loadTasks();
    }catch(error){
    console.error("Error creando tarea", error);
    }
}

async function deleteTask(taskId) {
  try {
    await fetch(`${API_URL}/tasks/${taskId}`, {
      method: "DELETE",
    });
  } catch (error) {
    console.error("Error eliminando tarea", error);
  }
}


const form = document.getElementById("task-form");
if(form){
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
}
loadTasks();