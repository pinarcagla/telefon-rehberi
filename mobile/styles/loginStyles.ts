import { StyleSheet } from "react-native";

export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "#fff7ec",
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#442f2a",
    marginBottom: 35,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e7ddd1",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#070d0d",
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#442f2a",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 5,
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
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

modalButton: {
  width: "100%",
  backgroundColor: "#442f2a",
  padding: 13,
  borderRadius: 12,
  alignItems: "center",
},

modalButtonText: {
  color: "#ffffff",
  fontSize: 16,
  fontWeight: "700",
},
});