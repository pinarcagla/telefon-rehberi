import { useEffect, useState } from "react";

import api from "../../api/axios";
import {
    getKisiler,
    searchKisiler
} from "../../../../shared/api/kisiler";

import "./Home.css";


function Home() {


    const [kisiler, setKisiler] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");



    useEffect(() => {

        kisileriGetir();

    }, []);





    const kisileriGetir = async () => {


        try {


            const response = await getKisiler(api);

              setKisiler(response.data);


        }

        catch(error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }


    };


    const handleSearch = async (value) => {


    setSearch(value);


    try {


        if(value.trim() === ""){


            kisileriGetir();

            return;

        }



        const response = await searchKisiler(api, value);
        setKisiler(response.data);


    }

    catch(error){

        console.log(error);

    }


};





    const ara = async () => {


        try {


            if(search.trim() === ""){


                kisileriGetir();

                return;

            }



           const response = await searchKisiler(api, search);

           setKisiler(response.data);


        }

        catch(error) {


            console.log(error);


        }


    };





    if(loading){


        return (

            <h2>

                Yükleniyor...

            </h2>

        );


    }





    return (


        <div className="home-page">



            <h1>

                Telefon Rehberi

            </h1>





            <div className="search-box">


    <input

        className="search-input"

        placeholder="Kişi ara..."

        value={search}

        onChange={(e)=>handleSearch(e.target.value)}

    />


    <button onClick={ara}>

        Ara

    </button>


</div>





            <div className="kisi-listesi">



                {

                    kisiler.map((kisi)=>(


                        <div

                            className="kisi-card"

                            key={kisi.id}

                        >


                            <h3>

                                {kisi.ad} {kisi.soyad}

                            </h3>



                            <p>

                                Birim: {kisi.birim}

                            </p>



                            <p>

                                Telefon: {kisi.telefon}

                            </p>



                            <p>

                                Sicil No: {kisi.sicilNo}

                            </p>



                        </div>


                    ))

                }



            </div>




        </div>


    );


}



export default Home;