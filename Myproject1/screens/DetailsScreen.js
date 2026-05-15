import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function DetailsScreen({ route }) {

  const name = route?.params?.name || "Unknown Pirate";
  const usn = route?.params?.usn || "N/A";
  const course = route?.params?.course || "N/A";

  return (
    <View style={styles.container}>
      <View style={styles.poster}>

        <Text style={styles.wanted}>PIRATE PROFILE</Text>

        <Image
          source={{ uri: "https://picfiles.alphacoders.com/621/thumb-1920-621078.jpeg" }}
          style={styles.image}
        />

        <Text style={styles.name}>{name}</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>USN:</Text>
          <Text style={styles.value}>{usn}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Course:</Text>
          <Text style={styles.value}>{course}</Text>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  poster: {
    width: '85%',
    backgroundColor: '#FDE68A',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 20,
  },

  wanted: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#7C2D12',
    marginBottom: 15,
    letterSpacing: 2,
  },

  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 15,
    borderWidth: 4,
    borderColor: '#7C2D12',
  },

  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#111827',
  },

  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },

  label: {
    fontWeight: 'bold',
    marginRight: 6,
    color: '#111827',
  },

  value: {
    color: '#1E293B',
  },
});