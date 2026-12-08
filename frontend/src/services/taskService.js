import API from "./api";

// Get all tasks
export const getTasks = () => {
    return API.get("/tasks");
};

// Add task
export const addTask = (taskData) => {
    return API.post("/tasks", taskData);
};

// Get one task
export const getTask = (id) => {
    return API.get(`/tasks/${id}`);
};

// Update task
export const updateTask = (id, taskData) => {
    return API.put(`/tasks/${id}`, taskData);
};

// Delete task
export const deleteTask = (id) => {
    return API.delete(`/tasks/${id}`);
};

// AI Task Summarizer
export const summarizeTask = (title, description) => {
    return API.post(
        "/ai/summarize",
        {
            title,
            description
        },
        {
            timeout: 30000
        }
    );
};