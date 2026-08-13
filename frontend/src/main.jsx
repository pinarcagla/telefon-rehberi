import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { AuthProvider } from "./context/AuthContext";
import { configureApi } from "../../shared/api/axios";

import "./styles/theme.css";
import "./styles/global.css";

configureApi(
    import.meta.env.VITE_API_BASE_URL,
    () => localStorage.getItem("token")
);

ReactDOM.createRoot(document.getElementById("root")).render(

    <React.StrictMode>

        <AuthProvider>

            <App />

        </AuthProvider>

    </React.StrictMode>

);