import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

const popularDestinations = [
  { id: '1', name: 'Bonanjo Market', area: 'Bonanjo, Douala', distance: '5.2 km' },
  { id: '2', name: 'Douala Airport', area: 'Airport, Douala', distance: '12.8 km' },
  { id: '3', name: 'Akwa Palace Hotel', area: 'Akwa, Douala', distance: '3.1 km' },
  { id: '4', name: 'Bonaberi Bridge', area: 'Bonaberi, Douala', distance: '8.7 km' },
  { id: '5', name: 'New Bell Market', area: 'New Bell, Douala', distance: '6.4 km' },
];

export default function DestinationSelectScreen() {
  const [destination, setDestination] = useState('');
  const [selectedDestination, setSelectedDestination] = useState<any>(null);
  const router = useRouter();

  const handleDestinationSelect = (dest: any) => {
    setSelectedDestination(dest);
    setDestination(dest.name);
  };

  const handleContinue = () => {
    if (!selectedDestination && !destination.trim()) {
      return;
    }
    
    const finalDestination = selectedDestination || {
      name: destination,
      area: destination,
      distance: '4.5 km' // dummy distance
    };
    
    router.push(`/price-calculation?destination=${encodeURIComponent(finalDestination.name)}&distance=${finalDestination.distance}`);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Where to?</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.locationRow}>
          <View style={styles.fromDot} />
          <Text style={styles.fromText}>Your Location (Akwa, Douala)</Text>
        </View>
        
        <View style={styles.line} />
        
        <View style={styles.locationRow}>
          <View style={styles.toDot} />
          <TextInput
            style={styles.destinationInput}
            placeholder="Enter destination"
            value={destination}
            onChangeText={setDestination}
            autoFocus
          />
        </View>
      </View>

      <ScrollView style={styles.destinationsList}>
        <Text style={styles.sectionTitle}>Popular Destinations</Text>
        
        {popularDestinations.map((dest) => (
          <TouchableOpacity 
            key={dest.id} 
            style={[
              styles.destinationCard,
              selectedDestination?.id === dest.id && styles.selectedCard
            ]}
            onPress={() => handleDestinationSelect(dest)}
          >
            <View style={styles.destinationInfo}>
              <Text style={styles.destinationName}>{dest.name}</Text>
              <Text style={styles.destinationArea}>{dest.area}</Text>
            </View>
            <Text style={styles.destinationDistance}>{dest.distance}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[
            styles.continueButton,
            (!selectedDestination && !destination.trim()) && styles.continueButtonDisabled
          ]}
          onPress={handleContinue}
          disabled={!selectedDestination && !destination.trim()}
        >
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  backButton: {
    fontSize: 24,
    color: '#333',
    marginRight: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  searchContainer: {
    backgroundColor: '#F8F9FA',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  fromDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
    marginRight: 16,
  },
  toDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF3B30',
    marginRight: 16,
  },
  line: {
    width: 2,
    height: 20,
    backgroundColor: '#E0E0E0',
    marginLeft: 3,
    marginBottom: 16,
  },
  fromText: {
    fontSize: 16,
    color: '#666',
  },
  destinationInput: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  destinationsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  destinationCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  selectedCard: {
    backgroundColor: '#E8F4FD',
    borderColor: '#007AFF',
  },
  destinationInfo: {
    flex: 1,
  },
  destinationName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  destinationArea: {
    fontSize: 14,
    color: '#666',
  },
  destinationDistance: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  footer: {
    padding: 20,
  },
  continueButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
  },
  continueButtonDisabled: {
    backgroundColor: '#B0B0B0',
  },
  continueText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});