import { getApi } from "./axios";

export const login = (data) => {
    return getApi().post("/auth/login", data);
};

export const registerUser = (data) => {
    return getApi().post("/auth/register", data);
};