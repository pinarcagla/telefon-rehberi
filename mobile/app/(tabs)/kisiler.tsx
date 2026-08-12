import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Image,
  Modal,
  Alert,
} from "react-native";

import api from "@/api/axios";
import {
  getKisiler,
  searchKisiler,
  updateKisi,
} from "@shared/api/kisiler";
import { kisilerStyles } from "@/styles/kisilerStyles";

type Kisi = {
  id: number;
  sicilNo: string;
  ad: string;
  soyad: string;
  birim: string;
  telefon: string;
};

export default function Kisiler() {
  const [kisiler, setKisiler] = useState<Kisi[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [duzenlenenId, setDuzenlenenId] = useState<number | null>(null);

  const [ad, setAd] = useState("");
  const [soyad, setSoyad] = useState("");
  const [birim, setBirim] = useState("");
  const [telefon, setTelefon] = useState("");

  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  useEffect(() => {
    kisileriGetir();
  }, []);

  const kisileriGetir = async () => {
    try {
      const response = await getKisiler(api);
      setKisiler(response.data);
    } catch (error) {
      console.log("Kişiler alınamadı:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (value: string) => {
    setSearch(value);

    try {
      if (value.trim() === "") {
        kisileriGetir();
        return;
      }

      const response = await searchKisiler(api, value);

      setKisiler(response.data);
    } catch (error) {
      console.log("Arama hatası:", error);
    }
  };

  const duzenlemeyiBaslat = (kisi: Kisi) => {
    setDuzenlenenId(kisi.id);

    setAd(kisi.ad);
    setSoyad(kisi.soyad);
    setBirim(kisi.birim);
    setTelefon(kisi.telefon);
  };

  const duzenlemeyiIptalEt = () => {
    setDuzenlenenId(null);

    setAd("");
    setSoyad("");
    setBirim("");
    setTelefon("");
  };

  const kisiyiGuncelle = async (id: number) => {
    try {
      await updateKisi(api, id, {
        ad: ad,
        soyad: soyad,
         birim: birim,
        telefon: telefon,
    });

      Alert.alert(
        "Başarılı",
        "Kişi bilgileri güncellendi."
      );

      duzenlemeyiIptalEt();
      kisileriGetir();
    } catch (error: any) {
      console.log("Güncelleme hatası:", error);
      console.log("STATUS:", error.response?.status);
      console.log("DATA:", error.response?.data);

      Alert.alert(
        "Hata",
        "Kişi bilgileri güncellenemedi."
      );
    }
  };

  const cikisYap = async () => {
    setLogoutModalVisible(false);

    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("role");

    router.replace("/login");
  };

  if (loading) {
    return (
      <View style={kisilerStyles.loadingContainer}>
        <ActivityIndicator size="large" />

        <Text style={kisilerStyles.loadingText}>
          Yükleniyor...
        </Text>
      </View>
    );
  }

  return (
    <View style={kisilerStyles.container}>

      <View style={kisilerStyles.header}>
        <Text style={kisilerStyles.title}>
          Kişi Yönetimi
        </Text>

        <TouchableOpacity
          onPress={() => setLogoutModalVisible(true)}
          style={kisilerStyles.logoutIconButton}
        >
          <Image
            source={require(
              "@/assets/images/logout-removebg-preview.png"
            )}
            style={kisilerStyles.logoutIcon}
          />
        </TouchableOpacity>
      </View>

      <TextInput
        style={kisilerStyles.searchInput}
        placeholder="Kişi ara..."
        value={search}
        onChangeText={handleSearch}
      />

      <FlatList
        style={{ flex: 1 }}
        data={kisiler}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={kisilerStyles.card}>

            {duzenlenenId === item.id ? (
              <>
                <Text style={kisilerStyles.name}>
                  {item.ad} {item.soyad}
                </Text>

                <Text style={kisilerStyles.info}>
                  Sicil No: {item.sicilNo}
                </Text>

                <TextInput
                  style={kisilerStyles.editInput}
                  placeholder="Ad"
                  value={ad}
                  onChangeText={setAd}
                />

                <TextInput
                  style={kisilerStyles.editInput}
                  placeholder="Soyad"
                  value={soyad}
                  onChangeText={setSoyad}
                />

                <TextInput
                  style={kisilerStyles.editInput}
                  placeholder="Birim"
                  value={birim}
                  onChangeText={setBirim}
                />

                <TextInput
                  style={kisilerStyles.editInput}
                  placeholder="Telefon"
                  value={telefon}
                  onChangeText={setTelefon}
                  keyboardType="phone-pad"
                />

                <TouchableOpacity
                  style={kisilerStyles.saveButton}
                  onPress={() => kisiyiGuncelle(item.id)}
                >
                  <Text style={kisilerStyles.saveText}>
                    Kaydet
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={kisilerStyles.cancelButton}
                  onPress={duzenlemeyiIptalEt}
                >
                  <Text style={kisilerStyles.cancelText}>
                    İptal
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text style={kisilerStyles.name}>
                  {item.ad} {item.soyad}
                </Text>

                <Text style={kisilerStyles.info}>
                  Birim: {item.birim}
                </Text>

                <Text style={kisilerStyles.info}>
                  Telefon: {item.telefon}
                </Text>

                <Text style={kisilerStyles.info}>
                  Sicil No: {item.sicilNo}
                </Text>

                <TouchableOpacity
                  style={kisilerStyles.editButton}
                  onPress={() => duzenlemeyiBaslat(item)}
                >
                  <Text style={kisilerStyles.editText}>
                    Düzenle
                  </Text>
                </TouchableOpacity>
              </>
            )}

          </View>
        )}
        ListEmptyComponent={
          <Text style={kisilerStyles.emptyText}>
            Kişi bulunamadı.
          </Text>
        }
      />

      <Modal
        visible={logoutModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() =>
          setLogoutModalVisible(false)
        }
      >
        <View style={kisilerStyles.modalOverlay}>

          <View style={kisilerStyles.modalContainer}>

            <Image
              source={require(
                "@/assets/images/logout-removebg-preview.png"
              )}
              style={kisilerStyles.modalIcon}
            />

            <Text style={kisilerStyles.modalTitle}>
              Çıkış Yap
            </Text>

            <Text style={kisilerStyles.modalMessage}>
              Çıkmak istediğinize emin misiniz?
            </Text>

            <View style={kisilerStyles.modalButtons}>

              <TouchableOpacity
                style={kisilerStyles.modalCancelButton}
                onPress={() =>
                  setLogoutModalVisible(false)
                }
              >
                <Text style={kisilerStyles.modalCancelText}>
                  İptal
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={kisilerStyles.modalConfirmButton}
                onPress={cikisYap}
              >
                <Text style={kisilerStyles.modalConfirmText}>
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