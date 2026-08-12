export const login = (api, data) => {
    return api.post("/auth/login", data);
};

export const registerUser = (api, data) => {
    return api.post("/auth/register", data);
};