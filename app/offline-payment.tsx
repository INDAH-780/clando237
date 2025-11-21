import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function OfflinePaymentScreen() {
  const [driverNumber, setDriverNumber] = useState('');
  const [passengerNumber, setPassengerNumber] = useState('');
  const [agreedPrice, setAgreedPrice] = useState('');
  const router = useRouter();

  const handleConfirm = () => {
    if (!driverNumber.trim() || !passengerNumber.trim()) {
      Alert.alert('Error', 'Please fill in all phone numbers');
      return;
    }

    Alert.alert(
      'Ride Confirmed! 🚗',
      `Your offline payment ride has been confirmed. Please contact the driver at ${driverNumber} to arrange pickup.`,
      [
        {
          text: 'OK',
          onPress: () => router.replace('/(tabs)')
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Offline Payment</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoIcon}>💰</Text>
        <Text style={styles.infoTitle}>Cash Payment</Text>
        <Text style={styles.infoDescription}>
          With offline payment, you'll negotiate the fare directly with your driver and pay in cash at the end of your trip.
        </Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Driver's Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="+237 6XX XXX XXX"
            value={driverNumber}
            onChangeText={setDriverNumber}
            keyboardType="phone-pad"
          />
          <Text style={styles.inputHint}>Contact number for the driver</Text>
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
          <Text style={styles.inputHint}>Your contact number</Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Agreed Price (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 1500 FCFA"
            value={agreedPrice}
            onChangeText={setAgreedPrice}
            keyboardType="numeric"
          />
          <Text style={styles.inputHint}>If you've already agreed on a price</Text>
        </View>
      </View>

      <View style={styles.tipsCard}>
        <Text style={styles.tipsTitle}>💡 Tips for Offline Payment</Text>
        <Text style={styles.tipItem}>• Agree on the fare before starting your trip</Text>
        <Text style={styles.tipItem}>• Ask for the standard rate to your destination</Text>
        <Text style={styles.tipItem}>• Keep small bills for easier payment</Text>
        <Text style={styles.tipItem}>• Confirm the route with your driver</Text>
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
          <Text style={styles.confirmText}>Confirm Ride</Text>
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
  infoCard: {
    backgroundColor: '#FFF8E1',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 30,
  },
  infoIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  infoDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  form: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 24,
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
    marginBottom: 4,
  },
  inputHint: {
    fontSize: 12,
    color: '#666',
  },
  tipsCard: {
    backgroundColor: '#F0F8FF',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 12,
  },
  tipItem: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 6,
    lineHeight: 18,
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