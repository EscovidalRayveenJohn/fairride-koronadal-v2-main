import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../../firebase/firebaseConfig'; // Correct path

const ReportIncidentScreen = ({ navigation }) => {
  const [tricycleNumber, setTricycleNumber] = useState('');
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmitReport = async () => {
    const user = auth.currentUser;
    if (!user) {
      Alert.alert('Error', 'You must be logged in to submit a report.');
      return;
    }

    if (!tricycleNumber || !details) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'reports'), {
        userId: user.uid,
        tricycleNumber: tricycleNumber,
        details: details,
        status: 'Pending', // Default status
        createdAt: serverTimestamp(),
      });

      Alert.alert('Success', 'Your report has been submitted.');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Submission Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Report an Incident</Text>
      <TextInput
        style={styles.input}
        placeholder="Tricycle Body Number (e.g., 1234)"
        value={tricycleNumber}
        onChangeText={setTricycleNumber}
        keyboardType="number-pad"
      />
      <TextInput
        style={[styles.input, styles.detailsInput]}
        placeholder="Please provide details of the incident..."
        value={details}
        onChangeText={setDetails}
        multiline
      />
      <TouchableOpacity style={styles.button} onPress={handleSubmitReport} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Submitting...' : 'Submit Report'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  detailsInput: {
    height: 150,
    textAlignVertical: 'top', // Align text to the top for multiline
    paddingTop: 15,
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#dc3545',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ReportIncidentScreen;
