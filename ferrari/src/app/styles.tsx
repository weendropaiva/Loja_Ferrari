import { StyleSheet, Dimensions } from "react-native";

const width = Dimensions.get("window").width;
const height = Dimensions.get("screen").height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  // Vídeo
  videoContainer: {
    backgroundColor: "black",
  },
  video: {
    zIndex: 1,
    height: height,
    width: width,
  },

  // Cards
  card: {
    backgroundColor: "#c5c5c5",
    borderWidth: 2,
    borderColor: "#3c3c3c",
    height: 300,
    margin: 8,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  cardBackground: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  nome: {
    fontSize: 48,
    color: "#ffffff",
    fontWeight: "bold",
    textTransform: "uppercase",
    textAlign: "center",
    textAlignVertical: "top",
    position: "relative",
  },

  // Menu hambúrguer
  menuButton: {
    marginLeft: 10,
  },
  drawer: {
    position: "absolute",
    top: 56,
    left: 0,
    width: 200,
    backgroundColor: "#1f1f1f",
    zIndex: 10,
    paddingVertical: 10,
    borderRightWidth: 1,
    borderRightColor: "#333",
  },

  introTextContainer: {
  marginVertical: 30,
  paddingHorizontal: 16,
  justifyContent: "center",
  alignItems: "center",
},
introText: {
  color: "#0f0e0eff",
  fontSize: 20,          
  fontWeight: "900",       
  textAlign: "center",
  textTransform: "uppercase",
  lineHeight: 44,
  textShadowColor: "#000", 
  textShadowOffset: { width: 2, height: 2 },
  textShadowRadius: 6,
},

});

export default styles;
