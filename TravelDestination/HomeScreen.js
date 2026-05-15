import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const HomeScreen = ({ navigation }) => {
  const [destination, setDestination] = useState('');

  const handleExplore = () => {
    if (destination.trim() === '') {
      alert('Please enter a destination name');
      return;
    }

    navigation.navigate('Destination', { destinationName: destination });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Travel Explorer</Text>
      <Text style={styles.heading}>Explore Your Destination</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Destination Name"
        placeholderTextColor="#999"
        value={destination}
        onChangeText={setDestination}
      />

      <TouchableOpacity style={styles.button} onPress={handleExplore}>
        <Text style={styles.buttonText}>Explore</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dfeaf7',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
    backgroundColor: '#5b86b1',
    width: '100%',
    textAlign: 'center',
    paddingVertical: 15,
    borderRadius: 10,
  },
  heading: {
    fontSize: 22,
    fontWeight: '600',
    color: '#333',
    marginBottom: 25,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#bbb',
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