import { useEffect, useState } from "react";

import api from "../../api/axios";
import {
    getProfile,
    updateProfile
} from "../../../../shared/api/profile";

import "./Profile.css";


function Profile() {


    const [profile, setProfile] = useState(null);

    const [editMode, setEditMode] = useState(false);

    const [formData, setFormData] = useState({
        ad: "",
        soyad: "",
        birim: "",
        telefon: ""
    });



    useEffect(() => {

        getir();

    }, []);



    const getir = async () => {

        try {

            const response = await getProfile(api);


            setProfile(response.data);


            setFormData({

                ad: response.data.ad,

                soyad: response.data.soyad,

                birim: response.data.birim,

                telefon: response.data.telefon

            });


        }
        catch(error){

            console.log(error);

        }

    };



    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };



    const guncelle = async () => {

        try {


            const response = await updateProfile(
                  api,
                  formData
            );


            setProfile(response.data);


            setFormData({

                ad: response.data.ad,

                soyad: response.data.soyad,

                birim: response.data.birim,

                telefon: response.data.telefon

            });


            setEditMode(false);


        }
        catch(error){

            console.log(error);

        }

    };



    if(!profile){

        return <h2>Yükleniyor...</h2>;

    }



    return (

        <div className="profile-page">


            <div className="profile-card">


                <h1>Profilim</h1>



                <div className="profile-item">

                    <span>Sicil No</span>

                    <p>{profile.sicilNo}</p>

                </div>



                <div className="profile-item">

                    <span>Email</span>

                    <p>{profile.email}</p>

                </div>



                <div className="profile-item">

                    <span>Ad</span>

                    {
                        editMode ?

                        <input
                            name="ad"
                            value={formData.ad}
                            onChange={handleChange}
                        />

                        :

                        <p>{profile.ad}</p>

                    }

                </div>



                <div className="profile-item">

                    <span>Soyad</span>

                    {
                        editMode ?

                        <input
                            name="soyad"
                            value={formData.soyad}
                            onChange={handleChange}
                        />

                        :

                        <p>{profile.soyad}</p>

                    }

                </div>



                <div className="profile-item">

                    <span>Birim</span>

                    {
                        editMode ?

                        <input
                            name="birim"
                            value={formData.birim}
                            onChange={handleChange}
                        />

                        :

                        <p>{profile.birim}</p>

                    }

                </div>



                <div className="profile-item">

                    <span>Telefon</span>

                    {
                        editMode ?

                        <input
                            name="telefon"
                            value={formData.telefon}
                            onChange={handleChange}
                        />

                        :

                        <p>{profile.telefon}</p>

                    }

                </div>



                {
                    editMode ?

                    <button onClick={guncelle}>
                        Kaydet
                    </button>

                    :

                    <button onClick={() => setEditMode(true)}>
                        Düzenle
                    </button>

                }


            </div>


        </div>

    );

}


export default Profile;