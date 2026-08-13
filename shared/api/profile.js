import { getApi } from "./axios";

export const getProfile = () => {
    return getApi().get("/profile");
};

export const updateProfile = (data) => {
    return getApi().put("/profile", data);
};