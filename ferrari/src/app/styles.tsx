import { StyleSheet, Dimensions } from "react-native";

const width = Dimensions.get('window').width;
const height = Dimensions.get('screen').height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000", 
  },
  videoContainer: {
    backgroundColor: 'black'
  },
  video: {
    zIndex: 1,
    height: height,
    width: width,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
  },
  card: {
    backgroundColor: '#c5c5c5',
    borderWidth: 2,
    borderColor: '#3c3c3c',
    height: 300,
    margin: 8,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden'
  },
  cardBackground: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  nome: {
    fontSize: 48,
    color: '#ffffff',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    textAlign: 'center',
    textAlignVertical: 'top',
    position: 'relative'
  }
});

export default styles;