import API from "./api";

// Get all users
export const getUsers = () => {
    return API.get("/users");
};

// Add user
export const addUser = (userData) => {
    return API.post("/users", userData);
};

// Get one user
export const getUser = (id) => {
    return API.get(`/users/${id}`);
};

// Update user
export const updateUser = (id, userData) => {
    return API.put(`/users/${id}`, userData);
};

// Delete user
export const deleteUser = (id) => {
    return API.delete(`/users/${id}`);
};