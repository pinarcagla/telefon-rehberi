import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Admin from "../pages/Admin/Admin";
import Profile from "../pages/Profile/Profile";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {

    return (

        <BrowserRouter>

            <Routes>


                <Route element={<MainLayout />}>


                    <Route
                        path="/"
                        element={
                            <ProtectedRoute>
                                <Home />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/profile"
                        element={
                           <ProtectedRoute>
                                <Profile />
                            </ProtectedRoute>
                        }
                    />

                    
                    <Route 
                        path="/admin"
                        element={
                            <ProtectedRoute role="ROLE_ADMIN">

                                <Admin />

                            </ProtectedRoute>
                        }
                    />


                </Route>



                <Route 
                    path="/login"
                    element={<Login />}
                />



                <Route 
                    path="/register"
                    element={<Register />}
                />


            </Routes>

        </BrowserRouter>

    );

}

export default AppRoutes;