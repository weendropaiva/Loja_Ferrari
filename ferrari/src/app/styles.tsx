import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  scrollView: {
    flexGrow: 1,
    width: '100%',
    padding: 8
  },
  card: {
    backgroundColor: '#c5c5c5',
    borderWidth: 2,
    borderColor: '#3c3c3c',
    width: 'auto',
    height: 300,
    margin: 8,
    borderRadius: 20,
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
    fontWeight: 'bold',
    textTransform: 'uppercase',
    textAlign: 'center',
    textAlignVertical: 'top',
    position: 'relative'
  }
});

export default styles;