import { StyleSheet } from "react-native";

export const profilStyles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#fff7ec",
    paddingHorizontal: 20,
    paddingTop: 45,
  },


  /* HEADER */

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },


  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#442f2a",
  },


  logoutIconButton: {
    padding: 5,
  },


  logoutIcon: {
    width: 32,
    height: 32,
    resizeMode: "contain",
  },


  /* LOADING */

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff7ec",
  },


  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#5f5f5f",
  },


  /* PROFİL KARTI */

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e7ddd1",
  },


  item: {
    marginBottom: 20,
  },


  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#5f5f5f",
    marginBottom: 6,
    textTransform: "uppercase",
  },


  value: {
    fontSize: 18,
    fontWeight: "600",
    color: "#070d0d",
  },


  /* TELEFON DÜZENLEME */

  phoneHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },


  editPhoneText: {
    color: "#442f2a",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 6,
  },


  phoneInput: {
    backgroundColor: "#fff7ec",
    borderWidth: 1,
    borderColor: "#e7ddd1",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#070d0d",
  },


  phoneButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },


  savePhoneButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#3d8b40",
  },


  savePhoneText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },


  cancelPhoneButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#5f5f5f",
  },


  cancelPhoneText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },


  /* ÇIKIŞ MODALI */

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    justifyContent: "center",
    alignItems: "center",
  },


  modalContainer: {
    width: "82%",
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
  },


  modalTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#442f2a",
    marginBottom: 12,
    textAlign: "center",
  },


  modalMessage: {
    fontSize: 16,
    color: "#5f5f5f",
    textAlign: "center",
    marginBottom: 22,
  },


  modalButtons: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
  },


  modalCancelButton: {
    flex: 1,
    padding: 13,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#5f5f5f",
  },


  modalCancelText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },


  modalConfirmButton: {
    flex: 1,
    padding: 13,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#442f2a",
  },


  modalConfirmText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },

});