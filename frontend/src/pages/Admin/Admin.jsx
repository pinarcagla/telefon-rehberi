import { useEffect, useState } from "react";

import api from "../../api/axios";

import {
    getKisiler,
    updateKisi,
    deleteKisi,
    createKisi
} from "../../../../shared/api/kisiler";

import "./Admin.css";


function Admin() {

    const [kisiler, setKisiler] = useState([]);

    const [formOpen, setFormOpen] = useState(false);

    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        ad: "",
        soyad: "",
        birim: "",
        telefon: ""
    });


    useEffect(() => {
        kisileriGetir();
    }, []);


    const kisileriGetir = async () => {

        try {

            const response = await getKisiler(api);

            setKisiler(response.data);

        }
        catch (error) {

            console.log(error);

        }

    };


    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


    const duzenle = (kisi) => {

        setEditingId(kisi.id);

        setFormData({
            ad: kisi.ad,
            soyad: kisi.soyad,
            birim: kisi.birim,
            telefon: kisi.telefon
        });

        setFormOpen(true);

    };


    const kisiSil = async (id) => {

        const onay = window.confirm(
            "Bu kişiyi silmek istediğinize emin misiniz?"
        );

        if (!onay) {
            return;
        }

        try {

            await deleteKisi(api, id);

            setKisiler(
                kisiler.filter(
                    (kisi) => kisi.id !== id
                )
            );

        }
        catch (error) {

            console.log(error);

        }

    };


    const kisiKaydet = async (e) => {

        e.preventDefault();

        try {

            if (editingId) {

                const response = await updateKisi(
                    api,
                    editingId,
                    formData
                );

                setKisiler(
                    kisiler.map((kisi) =>
                        kisi.id === editingId
                            ? response.data
                            : kisi
                    )
                );

            }
            else {

                const response = await createKisi(
                    api,
                    formData
                );

                setKisiler([
                    ...kisiler,
                    response.data
                ]);

            }


            setFormData({
                ad: "",
                soyad: "",
                birim: "",
                telefon: ""
            });

            setEditingId(null);

            setFormOpen(false);

        }
        catch (error) {

            console.log(error);

        }

    };


    return (

        <div className="admin-page">

            <div className="admin-header">

                <h1>
                    Admin Panel
                </h1>

                <button
                    onClick={() => {

                        setEditingId(null);

                        setFormData({
                            ad: "",
                            soyad: "",
                            birim: "",
                            telefon: ""
                        });

                        setFormOpen(true);

                    }}
                >
                    Yeni Kişi Ekle
                </button>

            </div>


            {formOpen && (

                <form
                    className="person-form"
                    onSubmit={kisiKaydet}
                >

                    <h2>
                        {editingId
                            ? "Kişiyi Düzenle"
                            : "Yeni Kişi Ekle"
                        }
                    </h2>


                    <input
                        name="ad"
                        placeholder="Ad"
                        value={formData.ad}
                        onChange={handleChange}
                    />


                    <input
                        name="soyad"
                        placeholder="Soyad"
                        value={formData.soyad}
                        onChange={handleChange}
                    />


                    <input
                        name="birim"
                        placeholder="Birim"
                        value={formData.birim}
                        onChange={handleChange}
                    />


                    <input
                        name="telefon"
                        placeholder="Telefon"
                        value={formData.telefon}
                        onChange={handleChange}
                    />


                    <button type="submit">
                        {editingId
                            ? "Güncelle"
                            : "Kaydet"
                        }
                    </button>

                </form>

            )}


            <div className="table-container">

                <table>

                    <thead>

                        <tr>

                            <th>
                                Sicil No
                            </th>

                            <th>
                                Ad
                            </th>

                            <th>
                                Soyad
                            </th>

                            <th>
                                Birim
                            </th>

                            <th>
                                Telefon
                            </th>

                            <th>
                                İşlem
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {kisiler.map((kisi) => (

                            <tr key={kisi.id}>

                                <td>
                                    {kisi.sicilNo}
                                </td>

                                <td>
                                    {kisi.ad}
                                </td>

                                <td>
                                    {kisi.soyad}
                                </td>

                                <td>
                                    {kisi.birim}
                                </td>

                                <td>
                                    {kisi.telefon}
                                </td>

                                <td>

                                    <button
                                        onClick={() =>
                                            duzenle(kisi)
                                        }
                                    >
                                        Düzenle
                                    </button>

                                    <button
                                        onClick={() =>
                                            kisiSil(kisi.id)
                                        }
                                    >
                                        Sil
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    );

}


export default Admin;