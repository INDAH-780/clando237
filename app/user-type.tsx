import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function UserTypeScreen() {
  const router = useRouter();

  const handleUserType = (type: 'passenger' | 'driver') => {
    if (type === 'passenger') {
      router.push('/signup');
    } else {
      router.push('/driver-signup');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.header}>
        <Text style={styles.title}>Join Clando</Text>
        <Text style={styles.subtitle}>Choose how you want to use our app</Text>
      </View>

      <View style={styles.options}>
        <TouchableOpacity 
          style={styles.optionCard} 
          onPress={() => handleUserType('passenger')}
        >
          <Text style={styles.optionTitle}>🚗 Passenger</Text>
          <Text style={styles.optionDescription}>Book rides and get to your destination</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionCard} 
          onPress={() => handleUserType('driver')}
        >
          <Text style={styles.optionTitle}>🚙 Driver</Text>
          <Text style={styles.optionDescription}>Drive and earn money</Text>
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
    paddingTop: 100,
    paddingHorizontal: 40,
    marginBottom: 60,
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
    borderWidth: 2,
    borderColor: 'transparent',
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
  },
});