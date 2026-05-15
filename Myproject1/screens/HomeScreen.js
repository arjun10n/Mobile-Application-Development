import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  StatusBar,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e'
      }}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" />

      <View style={styles.overlay}>

        <Text style={styles.smallTitle}>🏴‍☠️ The Grand Line Awaits</Text>

        <Text style={styles.mainTitle}>
             Student academy     </Text>

        <Text style={styles.story}>
          Across the vast oceans, legends are born.
          Only the brave dare to sail beyond the horizon.
          Today, your journey begins.
          Will you rise as the next Pirate King?
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            navigation.navigate('Details', {
              name: 'Arjun D',
              usn: 'RVU24CSE001',
              course: 'B.Sc Computer Science',
            })
          }
        >
          <Text style={styles.buttonText}>
            Enter the Grand Line 
          </Text>
        </TouchableOpacity>

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    padding: 25,
    justifyContent: 'center',
  },

  smallTitle: {
    color: '#FACC15',
    fontSize: 16,
    letterSpacing: 3,
    marginBottom: 10,
  },

  mainTitle: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  story: {
    color: '#E5E7EB',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 40,
  },

  button: {
    backgroundColor: '#DC2626',
    paddingVertical: 16,
    borderRadius: 40,
    alignItems: 'center',
    elevation: 15,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});