export const getProfile = (api) => {
  return api.get("/profile");
};

export const updateProfile = (api, data) => {
  return api.put("/profile", data);
};





/*export const getProfile = (api) => {
    return api.get("/profile");
};

export const updateProfile = (api, data) => {
    return api.put("/profile", data);
};*/