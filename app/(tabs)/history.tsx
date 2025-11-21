import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const dummyTrips = [
  {
    id: '1',
    from: 'Akwa, Douala',
    to: 'Bonanjo, Douala',
    date: '2024-01-15',
    time: '14:30',
    amount: '1,200 FCFA',
    status: 'Completed',
    driver: 'Jean Paul',
  },
  {
    id: '2',
    from: 'Makepe, Douala',
    to: 'Bonaberi, Douala',
    date: '2024-01-12',
    time: '09:15',
    amount: '2,500 FCFA',
    status: 'Completed',
    driver: 'Marie Claire',
  },
  {
    id: '3',
    from: 'Deido, Douala',
    to: 'New Bell, Douala',
    date: '2024-01-10',
    time: '18:45',
    amount: 'Cash Payment',
    status: 'Completed',
    driver: 'Samuel Nkomo',
  },
];

export default function HistoryScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.header}>
        <Text style={styles.title}>Trip History</Text>
        <Text style={styles.subtitle}>Your recent rides</Text>
      </View>

      <ScrollView style={styles.tripsList} showsVerticalScrollIndicator={false}>
        {dummyTrips.map((trip) => (
          <TouchableOpacity key={trip.id} style={styles.tripCard}>
            <View style={styles.tripHeader}>
              <Text style={styles.tripDate}>{trip.date} • {trip.time}</Text>
              <Text style={styles.tripStatus}>{trip.status}</Text>
            </View>
            
            <View style={styles.tripRoute}>
              <View style={styles.routePoint}>
                <View style={styles.fromDot} />
                <Text style={styles.locationText}>{trip.from}</Text>
              </View>
              <View style={styles.routeLine} />
              <View style={styles.routePoint}>
                <View style={styles.toDot} />
                <Text style={styles.locationText}>{trip.to}</Text>
              </View>
            </View>

            <View style={styles.tripFooter}>
              <Text style={styles.driverText}>Driver: {trip.driver}</Text>
              <Text style={styles.amountText}>{trip.amount}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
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
    marginBottom: 20,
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
  tripsList: {
    flex: 1,
    paddingHorizontal: 40,
  },
  tripCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  tripHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  tripDate: {
    fontSize: 14,
    color: '#666',
  },
  tripStatus: {
    fontSize: 12,
    color: '#4CAF50',
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    fontWeight: '600',
  },
  tripRoute: {
    marginBottom: 16,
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
  tripFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  driverText: {
    fontSize: 14,
    color: '#666',
  },
  amountText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
  },
});