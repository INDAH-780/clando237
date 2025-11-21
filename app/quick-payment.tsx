import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function QuickPaymentScreen() {
  const [driverNumber, setDriverNumber] = useState('');
  const [payoutNumber, setPayoutNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { destination, price, distance } = useLocalSearchParams();

  const handlePayment = () => {
    if (!driverNumber.trim() || !payoutNumber.trim()) {
      Alert.alert('Error', 'Please fill in both phone numbers');
      return;
    }

    setIsLoading(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert(
        'Payment Successful! 🎉',
        `Your payment of ${price} FCFA has been processed successfully.\n\nDriver: ${driverNumber}\nYour number: ${payoutNumber}\n\nThe driver will contact you shortly.`,
        [
          {
            text: 'OK',
            onPress: () => router.replace('/(tabs)')
          }
        ]
      );
    }, 2500);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Complete Payment</Text>
      </View>

      {/* Trip Summary */}
      <View style={styles.tripSummary}>
        <Text style={styles.summaryTitle}>🚗 Trip Summary</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Destination:</Text>
          <Text style={styles.summaryValue}>{destination}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Distance:</Text>
          <Text style={styles.summaryValue}>{distance} km</Text>
        </View>
        <View style={[styles.summaryRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total Amount:</Text>
          <Text style={styles.totalAmount}>{price} FCFA</Text>
        </View>
      </View>

      {/* Contact Information */}
      <View style={styles.contactForm}>
        <Text style={styles.formTitle}>📞 Contact Information</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Driver's Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="+237 6XX XXX XXX"
            value={driverNumber}
            onChangeText={setDriverNumber}
            keyboardType="phone-pad"
          />
          <Text style={styles.inputHint}>The driver who will pick you up</Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Your Payout Number</Text>
          <TextInput
            style={styles.input}
            placeholder="+237 6XX XXX XXX"
            value={payoutNumber}
            onChangeText={setPayoutNumber}
            keyboardType="phone-pad"
          />
          <Text style={styles.inputHint}>Your mobile money number for payment</Text>
        </View>
      </View>

      {/* Payment Method */}\n      <View style={styles.paymentMethod}>\n        <Text style={styles.methodTitle}>💳 Payment Method</Text>\n        <View style={styles.methodCard}>\n          <Text style={styles.methodIcon}>📱</Text>\n          <View style={styles.methodInfo}>\n            <Text style={styles.methodName}>Mobile Money</Text>\n            <Text style={styles.methodDescription}>MTN MoMo / Orange Money</Text>\n          </View>\n          <Text style={styles.methodAmount}>{price} FCFA</Text>\n        </View>\n      </View>

      {/* Payment Button */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[
            styles.payButton,
            (!driverNumber.trim() || !payoutNumber.trim() || isLoading) && styles.payButtonDisabled
          ]}
          onPress={handlePayment}
          disabled={!driverNumber.trim() || !payoutNumber.trim() || isLoading}
        >
          <Text style={styles.payButtonText}>
            {isLoading ? 'Processing Payment...' : `Pay ${price} FCFA Now`}
          </Text>
        </TouchableOpacity>
        
        <Text style={styles.securityText}>
          🔒 Secure payment powered by mobile money
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: 'white',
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
  tripSummary: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 12,
    marginTop: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  contactForm: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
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
    marginBottom: 4,
  },
  inputHint: {
    fontSize: 12,
    color: '#666',
  },
  paymentMethod: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  methodTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F8FF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  methodIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  methodInfo: {
    flex: 1,
  },
  methodName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  methodDescription: {
    fontSize: 14,
    color: '#666',
  },
  methodAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  footer: {
    padding: 20,
    marginTop: 'auto',
  },
  payButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 18,
    borderRadius: 12,
    marginBottom: 16,
  },
  payButtonDisabled: {
    backgroundColor: '#B0B0B0',
  },
  payButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  securityText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});