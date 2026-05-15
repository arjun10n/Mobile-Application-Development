import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const DestinationScreen = ({ route, navigation }) => {
  const { destinationName } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Travel Destination</Text>
      <Text style={styles.destinationText}>
        Destination: {destinationName}
      </Text>

      <Image
        source={require('../assets/goa.jpg')}
        style={styles.image}
        resizeMode="cover"
      />

      <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DestinationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dfeaf7',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    backgroundColor: '#5b86b1',
    width: '100%',
    textAlign: 'center',
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  destinationText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
  },
  image: {
    width: 280,
    height: 220,
    borderRadius: 10,
    marginBottom: 25,
  },
  button: {
    width: '100%',
    backgroundColor: '#5b86b1',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});