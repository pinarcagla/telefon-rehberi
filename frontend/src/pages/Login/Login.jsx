import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../api/axios";
import { login as loginUser } from "../../../../shared/api/auth";

import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";

import { useAuth } from "../../context/AuthContext";

import "./Login.css";

function Login() {
    const navigate = useNavigate();

    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await loginUser(
                api,
                formData
            );

            login(
                response.data.token,
                response.data.role
            );

            if (response.data.role === "ROLE_ADMIN") {
                navigate("/admin");
            } else {
                navigate("/");
            }

        } catch (error) {
            console.log("LOGIN ERROR:", error);
            console.log("STATUS:", error.response?.status);
            console.log("DATA:", error.response?.data);
console.log("REQUEST DATA:", formData);
    console.log("REQUEST URL:", error.config?.url);
    console.log("REQUEST HEADERS:", error.config?.headers);
            alert("Email veya şifre hatalı");
        }
    };

    return (
        <div className="login-page">

            <div className="login-card">

                <h1>
                    Giriş Yap
                </h1>

                <form onSubmit={handleSubmit}>

                    <Input
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                    />

                    <Input
                        name="password"
                        type="password"
                        placeholder="Şifre"
                        value={formData.password}
                        onChange={handleChange}
                    />

                    <Button type="submit">
                        Giriş Yap
                    </Button>

                    <p className="register-link">
                        Henüz hesabın yok mu?{" "}

                        <span
                            onClick={() => navigate("/register")}
                        >
                            Üye Ol
                        </span>
                    </p>

                </form>

            </div>

        </div>
    );
}

export default Login;