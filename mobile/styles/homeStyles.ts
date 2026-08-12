import { StyleSheet } from "react-native";

export const homeStyles = StyleSheet.create({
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

  list: {
    flex: 1,
  },

  card: {
    backgroundColor: "#ffffff",
    padding: 18,
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e7ddd1",
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#442f2a",
    marginBottom: 10,
  },

  info: {
    fontSize: 15,
    color: "#5f5f5f",
    marginBottom: 5,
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

  logoutIconButton: {
    padding: 5,
  },

  logoutIcon: {
    width: 32,
    height: 32,
    resizeMode: "contain",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(7, 13, 13, 0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  modalContainer: {
    width: "100%",
    backgroundColor: "#fff7ec",
    borderRadius: 24,
    padding: 25,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e7ddd1",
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
    marginBottom: 8,
  },

  modalMessage: {
    fontSize: 15,
    color: "#5f5f5f",
    textAlign: "center",
    marginBottom: 25,
  },

  modalButtons: {
    flexDirection: "row",
    width: "100%",
    gap: 10,
  },

  cancelButton: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#e7ddd1",
  },

  cancelText: {
    color: "#442f2a",
    fontSize: 15,
    fontWeight: "700",
  },

  confirmButton: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#d9534f",
  },

  confirmText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },
});