import { StyleSheet } from "react-native";

export const kisilerStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff7ec",
    paddingHorizontal: 20,
    paddingTop: 45,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#442f2a",
    marginBottom: 0,
  },

  logoutIconButton: {
    padding: 5,
  },

  logoutIcon: {
    width: 32,
    height: 32,
    resizeMode: "contain",
  },

  searchInput: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e7ddd1",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#070d0d",
    marginBottom: 18,
  },

  card: {
    backgroundColor: "#ffffff",
    padding: 18,
    marginBottom: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e7ddd1",
  },

  name: {
    fontSize: 19,
    fontWeight: "700",
    color: "#442f2a",
    marginBottom: 10,
  },

  info: {
    fontSize: 15,
    color: "#5f5f5f",
    marginBottom: 5,
  },

  editInput: {
    backgroundColor: "#fff7ec",
    borderWidth: 1,
    borderColor: "#e7ddd1",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#070d0d",
    marginBottom: 10,
  },

  editButton: {
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#442f2a",
  },

  editText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },

  saveButton: {
    marginTop: 5,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#3d8b40",
  },

  saveText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },

  cancelButton: {
    marginTop: 8,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#5f5f5f",
  },

  cancelText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },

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

  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    color: "#5f5f5f",
  },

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

  modalIcon: {
    width: 55,
    height: 55,
    resizeMode: "contain",
    marginBottom: 12,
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