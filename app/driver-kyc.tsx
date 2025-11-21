import { View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function DriverKYCScreen() {
  const [uploads, setUploads] = useState({
    photo: false,
    license: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const params = useLocalSearchParams();

  const handleUpload = (type: 'photo' | 'license') => {
    router.push(`/photo-capture?type=${type}`);
  };

  // Update upload status based on URL parameters
  useEffect(() => {
    if (params.photo === 'true') {
      setUploads(prev => ({ ...prev, photo: true }));
    }
    if (params.license === 'true') {
      setUploads(prev => ({ ...prev, license: true }));
    }
  }, [params]);

  const handleSubmit = () => {
    if (!uploads.photo || !uploads.license) {
      Alert.alert('Error', 'Please upload all required documents');
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      router.push('/driver-otp');
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Document Verification</Text>
          <Text style={styles.subtitle}>Upload required documents for KYC verification</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.uploadSection}>
            <Text style={styles.sectionTitle}>Profile Photo</Text>
            <TouchableOpacity 
              style={[styles.uploadCard, uploads.photo && styles.uploadedCard]}
              onPress={() => handleUpload('photo')}
            >
              <Text style={styles.uploadIcon}>📷</Text>
              <Text style={styles.uploadText}>
                {uploads.photo ? 'Photo Uploaded ✓' : 'Upload Your Photo'}
              </Text>
              <Text style={styles.uploadSubtext}>
                Clear photo of your face
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.uploadSection}>
            <Text style={styles.sectionTitle}>Driver's License</Text>
            <TouchableOpacity 
              style={[styles.uploadCard, uploads.license && styles.uploadedCard]}
              onPress={() => handleUpload('license')}
            >
              <Text style={styles.uploadIcon}>📄</Text>
              <Text style={styles.uploadText}>
                {uploads.license ? 'License Uploaded ✓' : 'Upload License'}
              </Text>
              <Text style={styles.uploadSubtext}>
                Clear photo of both sides
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              📋 Your documents will be reviewed within 24 hours. You'll receive a notification once approved.
            </Text>
          </View>

          <TouchableOpacity 
            style={[styles.submitButton, isLoading && styles.submitButtonDisabled]} 
            onPress={handleSubmit}
            disabled={isLoading}
          >
            <Text style={styles.submitText}>
              {isLoading ? 'Submitting...' : 'Submit for Review'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backText}>Back to previous step</Text>
          </TouchableOpacity>
        </View>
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
    paddingTop: 100,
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
  form: {
    paddingHorizontal: 40,
    paddingBottom: 40,
  },
  uploadSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  uploadCard: {
    backgroundColor: '#F8F9FA',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
  },
  uploadedCard: {
    backgroundColor: '#E8F5E8',
    borderColor: '#4CAF50',
    borderStyle: 'solid',
  },
  uploadIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  uploadText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  uploadSubtext: {
    fontSize: 14,
    color: '#666',
  },
  infoBox: {
    backgroundColor: '#F0F8FF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 32,
  },
  infoText: {
    fontSize: 14,
    color: '#007AFF',
    lineHeight: 20,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  submitButtonDisabled: {
    backgroundColor: '#B0B0B0',
  },
  submitText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  backText: {
    fontSize: 14,
    color: '#007AFF',
    textAlign: 'center',
  },
});