import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
} from "react-native";

import { router } from "expo-router";

import AsyncStorage from "@react-native-async-storage/async-storage";

import api from "@/api/axios";
import { login as loginUser } from "@shared/api/auth";

import { loginStyles } from "@/styles/loginStyles";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [modalVisible, setModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [loginSuccessful, setLoginSuccessful] = useState(false);

  const login = async () => {
    try {
      const response = await loginUser(api, {
  email: email,
  password: password,
});

      const token = response.data.token;
      const role = response.data.role;

      await AsyncStorage.setItem(
        "token",
        token
      );

      await AsyncStorage.setItem(
        "role",
        role
      );

      setModalTitle("Başarılı");
      setModalMessage("Giriş başarılı!");
      setLoginSuccessful(true);
      setModalVisible(true);

    } catch (error: any) {
      console.log("LOGIN ERROR:", error);

      console.log(
        "STATUS:",
        error.response?.status
      );

      console.log(
        "DATA:",
        error.response?.data
      );

      setModalTitle("Giriş Başarısız");

      setModalMessage(
        error.response?.data?.error ??
        "Email veya şifre hatalı."
      );

      setLoginSuccessful(false);
      setModalVisible(true);
    }
  };

  const modalKapat = () => {
    setModalVisible(false);

    if (loginSuccessful) {
      router.replace("/(tabs)");
    }
  };

  return (
    <View style={loginStyles.container}>

      <Text style={loginStyles.title}>
        Telefon Rehberi
      </Text>

      <TextInput
        style={loginStyles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        style={loginStyles.input}
        placeholder="Şifre"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={loginStyles.button}
        onPress={login}
      >
        <Text style={loginStyles.buttonText}>
          Giriş Yap
        </Text>
      </TouchableOpacity>


      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >

        <View style={loginStyles.modalOverlay}>

          <View style={loginStyles.modalContainer}>

            <Text style={loginStyles.modalTitle}>
              {modalTitle}
            </Text>

            <Text style={loginStyles.modalMessage}>
              {modalMessage}
            </Text>

            <TouchableOpacity
              style={loginStyles.modalButton}
              onPress={modalKapat}
            >
              <Text style={loginStyles.modalButtonText}>
                Tamam
              </Text>
            </TouchableOpacity>

          </View>

        </View>

      </Modal>

    </View>
  );
}