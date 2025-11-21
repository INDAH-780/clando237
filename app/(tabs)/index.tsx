import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, TextInput } from 'react-native';
import { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';

const bueaPlaces = [
  { id: '1', name: 'University of Buea', area: 'UB Campus, Buea, Southwest Region', lat: 4.1559, lng: 9.2904 },
  { id: '2', name: 'Mile 17 Motor Park', area: 'Mile 17, Buea, Southwest Region', lat: 4.1520, lng: 9.2850 },
  { id: '3', name: 'Buea Central Market', area: 'Town, Buea, Southwest Region', lat: 4.1540, lng: 9.2880 },
  { id: '4', name: 'Molyko Market', area: 'Molyko, Buea, Southwest Region', lat: 4.1580, lng: 9.2920 },
  { id: '5', name: 'Great Soppo Market', area: 'Great Soppo, Buea, Southwest Region', lat: 4.1600, lng: 9.2800 },
  { id: '6', name: 'Bonduma Market', area: 'Bonduma, Buea, Southwest Region', lat: 4.1480, lng: 9.2750 },
  { id: '7', name: 'Bokwango Junction', area: 'Bokwango, Buea, Southwest Region', lat: 4.1620, lng: 9.2950 },
  { id: '8', name: 'Clerks Quarters', area: 'Clerks Quarters, Buea, Southwest Region', lat: 4.1500, lng: 9.2820 },
  { id: '9', name: 'Government Bilingual High School', area: 'GBHS, Buea, Southwest Region', lat: 4.1530, lng: 9.2870 },
  { id: '10', name: 'Buea Stadium', area: 'Stadium, Buea, Southwest Region', lat: 4.1510, lng: 9.2860 },
  { id: '11', name: 'Sandpit Junction', area: 'Sandpit, Buea, Southwest Region', lat: 4.1490, lng: 9.2780 },
  { id: '12', name: 'Buea Town Hall', area: 'Town Hall, Buea, Southwest Region', lat: 4.1545, lng: 9.2885 },
  { id: '13', name: 'Checkpoint Junction', area: 'Checkpoint, Buea, Southwest Region', lat: 4.1470, lng: 9.2730 },
  { id: '14', name: 'Buea Hospital', area: 'Hospital, Buea, Southwest Region', lat: 4.1525, lng: 9.2875 },
  { id: '15', name: 'Lysoka Junction', area: 'Lysoka, Buea, Southwest Region', lat: 4.1650, lng: 9.3000 },
  { id: '16', name: 'Buea Mountain Club', area: 'Mountain Club, Buea, Southwest Region', lat: 4.1570, lng: 9.2910 },
  { id: '17', name: 'Wotutu Junction', area: 'Wotutu, Buea, Southwest Region', lat: 4.1460, lng: 9.2720 },
  { id: '18', name: 'Bova Junction', area: 'Bova, Buea, Southwest Region', lat: 4.1590, lng: 9.2930 },
  { id: '19', name: 'Buea Police Station', area: 'Police Station, Buea, Southwest Region', lat: 4.1535, lng: 9.2880 },
  { id: '20', name: 'Malingo Junction', area: 'Malingo, Buea, Southwest Region', lat: 4.1610, lng: 9.2940 },
];

export default function HomeScreen() {
  const [currentLocation, setCurrentLocation] = useState('Loading location...');
  const [userCoords, setUserCoords] = useState<{lat: number, lng: number} | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<any>(null);
  const [calculatedPrice, setCalculatedPrice] = useState<number | null>(null);
  const [searchText, setSearchText] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredPlaces, setFilteredPlaces] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setCurrentLocation('Mile 17 Motor Park, Buea, Southwest Region, Cameroon');
        setUserCoords({ lat: 4.1520, lng: 9.2850 });
        return;
      }

      let location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      setUserCoords({ lat: location.coords.latitude, lng: location.coords.longitude });
      
      let reverseGeocode = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
      
      if (reverseGeocode.length > 0) {
        const result = reverseGeocode[0];
        const street = result.street || result.name || '';
        const district = result.district || result.subregion || '';
        const city = result.city || '';
        const region = result.region || '';
        const country = result.country || 'Cameroon';
        
        let locationString = '';
        if (street) locationString += street + ', ';
        if (district) locationString += district + ', ';
        if (city) locationString += city + ', ';
        if (region) locationString += region + ', ';
        locationString += country;
        
        setCurrentLocation(locationString);
      }
    } catch (error) {
      setCurrentLocation('Mile 17 Motor Park, Buea, Southwest Region, Cameroon');
      setUserCoords({ lat: 4.1520, lng: 9.2850 });
    }
  };

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const calculatePrice = (distance: number) => {
    const basePrice = 500;
    const pricePerKm = 150;
    return Math.round(basePrice + (distance * pricePerKm));
  };

  const handleTextChange = (text: string) => {
    setSearchText(text);
    
    if (text.length >= 2) {
      // Create dummy suggestions based on what user types
      const dummySuggestions = [];
      
      // Add matching real places
      const realMatches = bueaPlaces.filter(place =>
        place.name.toLowerCase().includes(text.toLowerCase()) ||
        place.area.toLowerCase().includes(text.toLowerCase())
      );
      
      // Add dummy suggestions based on input
      const dummyPlaces = [
        { id: 'dummy1', name: `${text} Junction`, area: `${text} Area, Buea, Southwest Region`, lat: 4.1500, lng: 9.2800 },
        { id: 'dummy2', name: `${text} Market`, area: `${text} Quarter, Buea, Southwest Region`, lat: 4.1520, lng: 9.2820 },
        { id: 'dummy3', name: `${text} Motor Park`, area: `${text} Town, Buea, Southwest Region`, lat: 4.1540, lng: 9.2840 },
        { id: 'dummy4', name: `${text} Shopping Center`, area: `${text} Commercial, Buea, Southwest Region`, lat: 4.1560, lng: 9.2860 },
        { id: 'dummy5', name: `${text} Hospital`, area: `${text} Medical Center, Buea, Southwest Region`, lat: 4.1580, lng: 9.2880 },
      ];
      
      // Combine real matches with dummy suggestions
      const allSuggestions = [...realMatches, ...dummyPlaces];
      setFilteredPlaces(allSuggestions);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
      setFilteredPlaces([]);
    }
  };

  const handlePlaceSelect = (place: any) => {
    if (userCoords) {
      const distance = calculateDistance(userCoords.lat, userCoords.lng, place.lat, place.lng);
      const destination = {
        name: place.name,
        area: place.area,
        distance: distance,
        lat: place.lat,
        lng: place.lng
      };
      
      setSelectedDestination(destination);
      setCalculatedPrice(calculatePrice(distance));
      setSearchText(place.name);
      setShowSuggestions(false);
    }
  };

  const handlePopularDestinationSelect = (dest: any) => {
    if (userCoords) {
      const distance = calculateDistance(userCoords.lat, userCoords.lng, dest.lat, dest.lng);
      const updatedDest = { ...dest, distance };
      setSelectedDestination(updatedDest);
      setCalculatedPrice(calculatePrice(distance));
    }
  };

  const handlePayNow = () => {
    if (!selectedDestination || !calculatedPrice) {
      Alert.alert('Error', 'Please select a destination first');
      return;
    }
    
    router.push(`/quick-payment?destination=${encodeURIComponent(selectedDestination.name)}&price=${calculatedPrice}&distance=${selectedDestination.distance}`);
  };



  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Good day! 🙋‍♂️</Text>
          <Text style={styles.subtitle}>Where would you like to go?</Text>
        </View>

        {/* Current Location Card */}
        <View style={styles.locationCard}>
          <View style={styles.locationHeader}>
            <Text style={styles.locationIcon}>📍</Text>
            <View style={styles.locationInfo}>
              <Text style={styles.locationLabel}>Your current location</Text>
              <Text style={styles.locationText}>{currentLocation}</Text>
            </View>
            <TouchableOpacity onPress={getCurrentLocation}>
              <Text style={styles.refreshIcon}>🔄</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Destination Search */}
        <View style={styles.searchSection}>
          <Text style={styles.sectionTitle}>Where to?</Text>
          <View style={styles.searchContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search destination..."
              value={searchText}
              onChangeText={handleTextChange}
              onFocus={() => {
                if (searchText.length >= 2) {
                  setShowSuggestions(true);
                }
              }}
            />
          </View>

          {/* Search Suggestions */}
          {showSuggestions && filteredPlaces.length > 0 && (
            <View style={styles.suggestionsContainer}>
              {filteredPlaces.slice(0, 5).map((place) => (
                <TouchableOpacity
                  key={place.id}
                  style={styles.suggestionItem}
                  onPress={() => handlePlaceSelect(place)}
                >
                  <Text style={styles.suggestionIcon}>📍</Text>
                  <View style={styles.suggestionInfo}>
                    <Text style={styles.suggestionName}>{place.name}</Text>
                    <Text style={styles.suggestionArea}>{place.area}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Default Buea Suggestions */}
          {!showSuggestions && (
            <View style={styles.popularSection}>
              <Text style={styles.popularTitle}>Buea Destinations</Text>
              {bueaPlaces.map((dest) => (
                <TouchableOpacity
                  key={dest.id}
                  style={styles.suggestionItem}
                  onPress={() => handlePopularDestinationSelect(dest)}
                >
                  <Text style={styles.suggestionIcon}>📍</Text>
                  <View style={styles.suggestionInfo}>
                    <Text style={styles.suggestionName}>{dest.name}</Text>
                    <Text style={styles.suggestionArea}>{dest.area}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Price Display */}
        {calculatedPrice && selectedDestination && (
          <View style={styles.priceCard}>
            <Text style={styles.priceTitle}>💰 Trip Estimate</Text>
            <View style={styles.destinationInfo}>
              <Text style={styles.destinationName}>{selectedDestination.name}</Text>
              <Text style={styles.destinationArea}>{selectedDestination.area}</Text>
            </View>
            <View style={styles.priceDetails}>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Distance:</Text>
                <Text style={styles.priceValue}>{selectedDestination.distance.toFixed(1)} km</Text>
              </View>
              <View style={[styles.priceRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Trip Price:</Text>
                <Text style={styles.totalPrice}>{calculatedPrice.toLocaleString()} FCFA</Text>
              </View>
            </View>
            
            <TouchableOpacity style={styles.payButton} onPress={handlePayNow}>
              <Text style={styles.payButtonText}>Pay Now - {calculatedPrice.toLocaleString()} FCFA</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.backButton} onPress={() => { setSelectedDestination(null); setCalculatedPrice(null); setSearchText(''); setShowSuggestions(false); }}>
              <Text style={styles.backButtonText}>Choose Different Destination</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Quick Actions */}
        {!selectedDestination && (
          <View style={styles.quickActions}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionGrid}>
              <TouchableOpacity style={styles.actionCard}>
                <Text style={styles.actionIcon}>🕰️</Text>
                <Text style={styles.actionText}>Schedule Ride</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionCard}>
                <Text style={styles.actionIcon}>📞</Text>
                <Text style={styles.actionText}>Call Driver</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: 'white',
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  locationCard: {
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
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  locationInfo: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  locationText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  refreshIcon: {
    fontSize: 20,
  },
  searchSection: {
    paddingHorizontal: 20,
    marginTop: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 8,
  },
  searchIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  suggestionsContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  popularSection: {
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  popularTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    padding: 16,
    paddingBottom: 0,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  suggestionIcon: {
    fontSize: 16,
    marginRight: 12,
  },
  suggestionInfo: {
    flex: 1,
  },
  suggestionName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  suggestionArea: {
    fontSize: 14,
    color: '#666',
  },
  suggestionDistance: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  destinationInfo: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  destinationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  destinationArea: {
    fontSize: 14,
    color: '#666',
  },
  priceCard: {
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
  backButton: {
    backgroundColor: '#F0F0F0',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  backButtonText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  priceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  priceDetails: {
    marginBottom: 20,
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
    paddingTop: 12,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  payButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
  },
  payButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  quickActions: {
    paddingHorizontal: 20,
    marginTop: 30,
    marginBottom: 30,
  },
  actionGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
});
