import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../api/axios";
import { registerUser } from "../../../../shared/api/auth";

import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";

import "./Register.css";


function Register() {


    const navigate = useNavigate();



    const [formData, setFormData] = useState({

        name: "",

        surname: "",

        email: "",

        password: "",

        birim:"",

        telefon:""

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


            await registerUser(
                  api,
                  formData
            );


            alert("Kayıt başarılı");


            navigate("/login");


        }

        catch(error) {


            console.log(error);

            alert(
                "Kayıt sırasında hata oluştu"
            );


        }


    };



    return (

        <div className="register-page">


            <div className="register-card">


                <h1>
                    Kayıt Ol
                </h1>



                <form onSubmit={handleSubmit}>


                    <Input

                        name="name"

                        placeholder="İsim"

                        value={formData.name}

                        onChange={handleChange}

                    />



                    <Input

                        name="surname"

                        placeholder="Soyisim"

                        value={formData.surname}

                        onChange={handleChange}

                    />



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
                    


<Input

    name="birim"

    placeholder="Birim"

    value={formData.birim}

    onChange={handleChange}

/>


<Input

    name="telefon"

    placeholder="Telefon"

    value={formData.telefon}

    onChange={handleChange}

/>



                    <Button type="submit">

                        Kayıt Ol

                    </Button>



                </form>


            </div>


        </div>

    );

}


export default Register;