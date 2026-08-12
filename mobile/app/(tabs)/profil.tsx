import { useEffect, useState } from "react";

import {
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  Image,
  Modal,
  TextInput,
} from "react-native";

import { profilStyles } from "@/styles/profilStyles";
import { router } from "expo-router";

import api from "@/api/axios";
import {
  getProfile,
  updateProfile,
} from "@shared/api/profile";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Profile = {
  ad: string;
  soyad: string;
  sicilNo: string;
  birim: string;
  telefon: string;
};

export default function Profil() {
  const [profile, setProfile] = useState<Profile | null>(null);

  const [logoutModalVisible, setLogoutModalVisible] =
    useState(false);

  const [telefonDuzenleniyor, setTelefonDuzenleniyor] =
    useState(false);

  const [telefon, setTelefon] = useState("");

  useEffect(() => {
    profiliGetir();
  }, []);

  const profiliGetir = async () => {
    try {
      const response = await getProfile(api);

      setProfile(response.data);
      setTelefon(response.data.telefon);
    } catch (error: any) {
      console.log("PROFILE ERROR:", error);
      console.log("PROFILE STATUS:", error.response?.status);
      console.log("PROFILE DATA:", error.response?.data);
    }
  };

  const cikisYap = async () => {
    setLogoutModalVisible(false);

    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("role");

    router.replace("/login");
  };

  const telefonDuzenlemeyiBaslat = () => {
    if (!profile) return;

    setTelefon(profile.telefon);
    setTelefonDuzenleniyor(true);
  };

  const telefonDuzenlemeyiIptalEt = () => {
    if (!profile) return;

    setTelefon(profile.telefon);
    setTelefonDuzenleniyor(false);
  };

  const telefonGuncelle = async () => {
    if (!profile) return;

    try {
      const response = await updateProfile(api, {
      telefon: telefon,
      ad: profile.ad,
      soyad: profile.soyad,
      birim: profile.birim,

      });

      setProfile({
        ...profile,
        telefon: response.data.telefon ?? telefon,
      });

      setTelefon(response.data.telefon ?? telefon);
      setTelefonDuzenleniyor(false);

    } catch (error: any) {

      console.log(
        "TELEFON GÜNCELLEME HATASI:",
        error
      );

      console.log(
        "STATUS:",
        error.response?.status
      );

      console.log(
        "DATA:",
        error.response?.data
      );
    }
  };

  if (!profile) {
    return (
      <View style={profilStyles.loadingContainer}>

        <ActivityIndicator size="large" />

        <Text style={profilStyles.loadingText}>
          Profil yükleniyor...
        </Text>

      </View>
    );
  }

  return (
    <View style={profilStyles.container}>

      {/* BAŞLIK + SAĞ ÜST ÇIKIŞ */}

      <View style={profilStyles.header}>

        <Text style={profilStyles.title}>
          Profilim
        </Text>

        <TouchableOpacity
          onPress={() =>
            setLogoutModalVisible(true)
          }
          style={profilStyles.logoutIconButton}
        >

          <Image
            source={require(
              "@/assets/images/logout-removebg-preview.png"
            )}
            style={profilStyles.logoutIcon}
          />

        </TouchableOpacity>

      </View>


      {/* PROFİL KARTI */}

      <View style={profilStyles.card}>

        <View style={profilStyles.item}>

          <Text style={profilStyles.label}>
            Ad
          </Text>

          <Text style={profilStyles.value}>
            {profile.ad}
          </Text>

        </View>


        <View style={profilStyles.item}>

          <Text style={profilStyles.label}>
            Soyad
          </Text>

          <Text style={profilStyles.value}>
            {profile.soyad}
          </Text>

        </View>


        <View style={profilStyles.item}>

          <Text style={profilStyles.label}>
            Sicil No
          </Text>

          <Text style={profilStyles.value}>
            {profile.sicilNo}
          </Text>

        </View>


        <View style={profilStyles.item}>

          <Text style={profilStyles.label}>
            Birim
          </Text>

          <Text style={profilStyles.value}>
            {profile.birim}
          </Text>

        </View>


        {/* TELEFON */}

        <View style={profilStyles.item}>

          <View style={profilStyles.phoneHeader}>

            <Text style={profilStyles.label}>
              Telefon
            </Text>

            {!telefonDuzenleniyor && (
              <TouchableOpacity
                onPress={telefonDuzenlemeyiBaslat}
              >

                <Text style={profilStyles.editPhoneText}>
                  Düzenle
                </Text>

              </TouchableOpacity>
            )}

          </View>


          {!telefonDuzenleniyor ? (

            <Text style={profilStyles.value}>
              {profile.telefon}
            </Text>

          ) : (

            <>

              <TextInput
                style={profilStyles.phoneInput}
                value={telefon}
                onChangeText={setTelefon}
                keyboardType="phone-pad"
                placeholder="Telefon numarası"
              />

              <View style={profilStyles.phoneButtons}>

                <TouchableOpacity
                  style={profilStyles.savePhoneButton}
                  onPress={telefonGuncelle}
                >

                  <Text
                    style={profilStyles.savePhoneText}
                  >
                    Kaydet
                  </Text>

                </TouchableOpacity>


                <TouchableOpacity
                  style={profilStyles.cancelPhoneButton}
                  onPress={telefonDuzenlemeyiIptalEt}
                >

                  <Text
                    style={profilStyles.cancelPhoneText}
                  >
                    İptal
                  </Text>

                </TouchableOpacity>

              </View>

            </>

          )}

        </View>

      </View>


      {/* ÇIKIŞ MODALI */}

      <Modal
        visible={logoutModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() =>
          setLogoutModalVisible(false)
        }
      >

        <View style={profilStyles.modalOverlay}>

          <View style={profilStyles.modalContainer}>

            <Text style={profilStyles.modalTitle}>
              Çıkış Yap
            </Text>

            <Text style={profilStyles.modalMessage}>
              Çıkmak istediğinize emin misiniz?
            </Text>

            <View style={profilStyles.modalButtons}>

              <TouchableOpacity
                style={profilStyles.modalCancelButton}
                onPress={() =>
                  setLogoutModalVisible(false)
                }
              >

                <Text
                  style={profilStyles.modalCancelText}
                >
                  İptal
                </Text>

              </TouchableOpacity>


              <TouchableOpacity
                style={profilStyles.modalConfirmButton}
                onPress={cikisYap}
              >

                <Text
                  style={profilStyles.modalConfirmText}
                >
                  Çıkış Yap
                </Text>

              </TouchableOpacity>

            </View>

          </View>

        </View>

      </Modal>

    </View>
  );
}