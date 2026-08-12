import { useEffect, useState } from "react";

import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Image,
  Modal,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

import api from "@/api/axios";
import {
  getKisiler,
  searchKisiler,
} from "@shared/api/kisiler";

import { homeStyles } from "@/styles/homeStyles";

type Kisi = {
  id: number;
  sicilNo: string;
  ad: string;
  soyad: string;
  birim: string;
  telefon: string;
};

export default function Home() {
  const [kisiler, setKisiler] = useState<Kisi[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  useEffect(() => {
    kisileriGetir();
  }, []);

  const kisileriGetir = async () => {
    try {
      const response = await getKisiler(api);

      console.log("KİŞİLER STATUS:", response.status);
      console.log("KİŞİLER DATA:", response.data);

      setKisiler(response.data);
    } catch (error: any) {
      console.log("KİŞİLER HATASI:", error);
      console.log("STATUS:", error.response?.status);
      console.log("DATA:", error.response?.data);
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

  const cikisYap = async () => {
    setLogoutModalVisible(false);

    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("role");

    router.replace("/login");
  };

  if (loading) {
    return (
      <View style={homeStyles.loadingContainer}>
        <ActivityIndicator size="large" />

        <Text style={homeStyles.loadingText}>
          Yükleniyor...
        </Text>
      </View>
    );
  }

  return (
    <View style={homeStyles.container}>

      <View style={homeStyles.header}>
        <Text style={homeStyles.title}>
          Telefon Rehberi
        </Text>

        <TouchableOpacity
          onPress={() => setLogoutModalVisible(true)}
          style={homeStyles.logoutIconButton}
        >
          <Image
            source={require("@/assets/images/logout-removebg-preview.png")}
            style={homeStyles.logoutIcon}
          />
        </TouchableOpacity>
      </View>

      <TextInput
        style={homeStyles.searchInput}
        placeholder="Kişi ara..."
        value={search}
        onChangeText={handleSearch}
      />

      <FlatList
        style={homeStyles.list}
        data={kisiler}
        keyExtractor={(item) => item.id.toString()}

        renderItem={({ item }) => (
          <View style={homeStyles.card}>

            <Text style={homeStyles.name}>
              {item.ad} {item.soyad}
            </Text>

            <Text style={homeStyles.info}>
              Birim: {item.birim}
            </Text>

            <Text style={homeStyles.info}>
              Telefon: {item.telefon}
            </Text>

            <Text style={homeStyles.info}>
              Sicil No: {item.sicilNo}
            </Text>

          </View>
        )}

        ListEmptyComponent={
          <Text style={homeStyles.emptyText}>
            Kişi bulunamadı.
          </Text>
        }
      />

      <Modal
        visible={logoutModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setLogoutModalVisible(false)}
      >
        <View style={homeStyles.modalOverlay}>

          <View style={homeStyles.modalContainer}>
            
            <Text style={homeStyles.modalTitle}>
              Çıkış Yap
            </Text>

            <Text style={homeStyles.modalMessage}>
              Çıkmak istediğinize emin misiniz?
            </Text>

            <View style={homeStyles.modalButtons}>

              <TouchableOpacity
                style={homeStyles.cancelButton}
                onPress={() => setLogoutModalVisible(false)}
              >
                <Text style={homeStyles.cancelText}>
                  İptal
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={homeStyles.confirmButton}
                onPress={cikisYap}
              >
                <Text style={homeStyles.confirmText}>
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