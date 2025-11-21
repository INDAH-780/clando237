import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function PriceCalculationScreen() {
  const [driverNumber, setDriverNumber] = useState('');
  const [passengerNumber, setPassengerNumber] = useState('');
  const router = useRouter();
  const { destination, distance } = useLocalSearchParams();

  // Calculate dummy price based on distance
  const calculatePrice = () => {
    const distanceNum = parseFloat(distance as string);
    const basePrice = 500;
    const pricePerKm = 150;
    return Math.round(basePrice + (distanceNum * pricePerKm));
  };

  const totalPrice = calculatePrice();

  const handleConfirm = () => {
    if (!driverNumber.trim() || !passengerNumber.trim()) {
      return;
    }
    
    router.push(`/momo-payment?price=${totalPrice}&destination=${destination}&driverNumber=${driverNumber}&passengerNumber=${passengerNumber}`);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Trip Details</Text>
      </View>

      <View style={styles.tripCard}>
        <Text style={styles.cardTitle}>📍 Trip Summary</Text>
        
        <View style={styles.routeInfo}>
          <View style={styles.routePoint}>
            <View style={styles.fromDot} />
            <Text style={styles.locationText}>Your Location (Akwa, Douala)</Text>
          </View>
          <View style={styles.routeLine} />
          <View style={styles.routePoint}>
            <View style={styles.toDot} />
            <Text style={styles.locationText}>{destination}</Text>
          </View>
        </View>

        <View style={styles.priceBreakdown}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Distance:</Text>
            <Text style={styles.priceValue}>{distance}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Base fare:</Text>
            <Text style={styles.priceValue}>500 FCFA</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Distance fare:</Text>
            <Text style={styles.priceValue}>{totalPrice - 500} FCFA</Text>
          </View>
          <View style={[styles.priceRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalValue}>{totalPrice.toLocaleString()} FCFA</Text>
          </View>
        </View>
      </View>

      <View style={styles.contactForm}>
        <Text style={styles.formTitle}>Contact Information</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Driver's Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="+237 6XX XXX XXX"
            value={driverNumber}
            onChangeText={setDriverNumber}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Your Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="+237 6XX XXX XXX"
            value={passengerNumber}
            onChangeText={setPassengerNumber}
            keyboardType="phone-pad"
          />
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[
            styles.confirmButton,
            (!driverNumber.trim() || !passengerNumber.trim()) && styles.confirmButtonDisabled
          ]}
          onPress={handleConfirm}
          disabled={!driverNumber.trim() || !passengerNumber.trim()}
        >
          <Text style={styles.confirmText}>Confirm & Pay {totalPrice.toLocaleString()} FCFA</Text>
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
  tripCard: {
    backgroundColor: '#F8F9FA',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  routeInfo: {
    marginBottom: 20,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  fromDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
    marginRight: 12,
  },
  toDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF3B30',
    marginRight: 12,
  },
  routeLine: {
    width: 2,
    height: 20,
    backgroundColor: '#E0E0E0',
    marginLeft: 3,
    marginBottom: 8,
  },
  locationText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  priceBreakdown: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 16,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
  },
  priceValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 8,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  contactForm: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    backgroundColor: '#F8F9FA',
  },
  footer: {
    padding: 20,
    marginTop: 'auto',
  },
  confirmButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
  },
  confirmButtonDisabled: {
    backgroundColor: '#B0B0B0',
  },
  confirmText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});