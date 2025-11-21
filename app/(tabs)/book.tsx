import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function BookScreen() {
  const router = useRouter();

  const handlePaymentType = (type: 'offline' | 'calculated') => {
    if (type === 'calculated') {
      router.push('/destination-select');
    } else {
      router.push('/offline-payment');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.header}>
        <Text style={styles.title}>Book a Ride</Text>
        <Text style={styles.subtitle}>Choose your payment method</Text>
      </View>

      <View style={styles.options}>
        <TouchableOpacity 
          style={styles.optionCard} 
          onPress={() => handlePaymentType('calculated')}
        >
          <Text style={styles.optionIcon}>📍</Text>
          <Text style={styles.optionTitle}>Calculated Distance</Text>
          <Text style={styles.optionDescription}>
            Set destination and pay based on distance traveled
          </Text>
          <Text style={styles.optionPrice}>From 500 FCFA</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionCard} 
          onPress={() => handlePaymentType('offline')}
        >
          <Text style={styles.optionIcon}>💰</Text>
          <Text style={styles.optionTitle}>Offline Payment</Text>
          <Text style={styles.optionDescription}>
            Pay directly to the driver after your trip
          </Text>
          <Text style={styles.optionPrice}>Negotiate with driver</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          💡 Calculated distance payment offers transparent pricing and secure mobile money transactions.
        </Text>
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
    paddingTop: 60,
    paddingHorizontal: 40,
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  options: {
    paddingHorizontal: 40,
    gap: 20,
  },
  optionCard: {
    backgroundColor: '#F8F9FA',
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  optionIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  optionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  optionDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  optionPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  infoBox: {
    backgroundColor: '#F0F8FF',
    margin: 40,
    padding: 16,
    borderRadius: 12,
    marginTop: 'auto',
    marginBottom: 40,
  },
  infoText: {
    fontSize: 14,
    color: '#007AFF',
    lineHeight: 20,
  },
});