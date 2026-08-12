import { NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import "./Navbar.css";


function Navbar() {


    const navigate = useNavigate();

    const { token, role, logout } = useAuth();



    const handleLogout = () => {

        logout();

        navigate("/login");

    };



    return (

        <nav className="navbar">


            <div className="navbar-container">


                <div className="navbar-logo">

                    Telefon Rehberi

                </div>



                <div className="navbar-links">


                    <NavLink to="/">
                        Ana Sayfa
                    </NavLink>



                    {
                        !token && (

                            <>

                                <NavLink to="/login">
                                    Giriş
                                </NavLink>


                                <NavLink to="/register">
                                    Kayıt Ol
                                </NavLink>

                            </>

                        )
                    }



                    {
                        token && role === "ROLE_ADMIN" && (

                            <NavLink to="/admin">
                                Admin
                            </NavLink>

                        )
                    }

                    {
                        token && role === "ROLE_USER" && (

                          <NavLink to="/profile">
                              Profilim
                          </NavLink>

                        )
                   }

                    {
                        token && (

                            <button
                                className="logout-button"
                                onClick={handleLogout}
                            >
                                Çıkış
                            </button>

                        )
                    }


                </div>


            </div>


        </nav>

    );

}


export default Navbar;