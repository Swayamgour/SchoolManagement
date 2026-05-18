// src/screens/student/DigitalIDCard.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Share,
  ScrollView
} from 'react-native';
import { Card, Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import QRCode from 'react-native-qrcode-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { ScrollView } from 'react-native-gesture-handler';

const DigitalIDCard = ({  onLogout  }: any) => {
  console.log(onLogout)

  const studentData = {
    name: 'Rahul Sharma',
    class: 'Class 10',
    section: 'A',
    rollNo: '25',
    admissionNo: '20240025',
    bloodGroup: 'O+',
    fatherName: 'Rajesh Sharma',
    motherName: 'Neha Sharma',
    phone: '+91 98765 43210',
    address: '123, Green Park, New Delhi',
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Digital ID Card - ${studentData.name}, ${studentData.class} ${studentData.section}`,
      });
    } catch (error) {
      console.error(error);
    }
  };

  // const handleLogout = async () => {
  //   onLogin(null);
  // };

  const handleDownload = () => {
    // Implement download functionality
    console.log('Download ID Card');
  };

  return (
    <ScrollView
      style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text style={styles.headerTitle}>Digital ID Card</Text>
        <Text style={styles.headerSubtitle}>School Identification</Text>
      </LinearGradient>

      <Card style={styles.idCard}>
        <LinearGradient
          colors={['#fff', '#f8f9fa']}
          style={styles.idCardContent}
        >
          <View style={styles.idHeader}>
            <View style={styles.schoolInfo}>
              <Text style={styles.schoolName}>ELITE SCHOOL</Text>
              <Text style={styles.schoolTagline}>Excellence in Education</Text>
            </View>
            <Image
              source={{ uri: 'https://via.placeholder.com/60' }}
              style={styles.schoolLogo}
            />
          </View>

          <View style={styles.studentInfo}>
            <View style={styles.photoContainer}>
              <Image
                source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }}
                style={styles.studentPhoto}
              />
              <TouchableOpacity style={styles.editIcon}>
                <Icon name="camera" size={16} color="#fff" />
              </TouchableOpacity>
            </View>

            <View style={styles.details}>
              <Text style={styles.studentName}>{studentData.name}</Text>
              <Text style={styles.studentClass}>
                {studentData.class} - {studentData.section} | Roll No: {studentData.rollNo}
              </Text>
              <Text style={styles.admissionNo}>Admission No: {studentData.admissionNo}</Text>
            </View>
          </View>

          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Icon name="account" size={20} color="#667eea" />
              <Text style={styles.infoLabel}>Father's Name</Text>
              <Text style={styles.infoValue}>{studentData.fatherName}</Text>
            </View>

            <View style={styles.infoItem}>
              <Icon name="account-multiple" size={20} color="#667eea" />
              <Text style={styles.infoLabel}>Mother's Name</Text>
              <Text style={styles.infoValue}>{studentData.motherName}</Text>
            </View>

            <View style={styles.infoItem}>
              <Icon name="water" size={20} color="#667eea" />
              <Text style={styles.infoLabel}>Blood Group</Text>
              <Text style={styles.infoValue}>{studentData.bloodGroup}</Text>
            </View>

            <View style={styles.infoItem}>
              <Icon name="phone" size={20} color="#667eea" />
              <Text style={styles.infoLabel}>Phone</Text>
              <Text style={styles.infoValue}>{studentData.phone}</Text>
            </View>
          </View>

          <View style={styles.addressSection}>
            <Icon name="map-marker" size={20} color="#667eea" />
            <Text style={styles.addressText}>{studentData.address}</Text>
          </View>

          <View style={styles.qrSection}>
            <QRCode
              value={JSON.stringify({
                id: studentData.admissionNo,
                name: studentData.name,
                class: studentData.class,
              })}
              size={100}
              backgroundColor="white"
            />
            <Text style={styles.qrText}>Scan for verification</Text>
          </View>

          <View style={styles.signatureSection}>
            <View style={styles.signatureLine}>
              <Text style={styles.signatureText}>Student's Signature</Text>
            </View>
            <View style={styles.signatureLine}>
              <Text style={styles.signatureText}>Principal's Signature</Text>
            </View>
          </View>

          <Text style={styles.validity}>Valid for Academic Year 2024-25</Text>
        </LinearGradient>
      </Card>

      <View style={styles.actionButtons}>
        <Button
          mode="contained"
          onPress={handleShare}
          style={styles.shareButton}
          icon="share-variant"
        >
          Share
        </Button>
        <Button
          mode="outlined"
          onPress={handleDownload}
          style={styles.downloadButton}
          icon="download"
        >
          Download
        </Button>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
        <LinearGradient
          colors={['#ef4444', '#dc2626']}
          style={styles.logoutGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <Icon name="logout" size={24} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </LinearGradient>
      </TouchableOpacity>

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingTop: 40,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  idCard: {
    margin: 20,
    marginTop: -20,
    borderRadius: 20,
    elevation: 10,
    overflow: 'hidden',
  },
  idCardContent: {
    padding: 20,
  },
  idHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  schoolInfo: {
    flex: 1,
  },
  schoolName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  schoolTagline: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
  },
  schoolLogo: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  studentInfo: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  photoContainer: {
    position: 'relative',
    marginRight: 15,
  },
  studentPhoto: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#667eea',
  },
  editIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#667eea',
    borderRadius: 12,
    padding: 4,
  },
  details: {
    flex: 1,
    justifyContent: 'center',
  },
  studentName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  studentClass: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  admissionNo: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  infoItem: {
    width: '50%',
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '500',
    color: '#333',
    marginTop: 2,
  },
  addressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    marginBottom: 15,
  },
  addressText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 10,
    flex: 1,
  },
  qrSection: {
    alignItems: 'center',
    marginBottom: 15,
  },
  qrText: {
    fontSize: 10,
    color: '#999',
    marginTop: 8,
  },
  signatureSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  signatureLine: {
    flex: 1,
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    marginHorizontal: 10,
    paddingTop: 5,
  },
  signatureText: {
    fontSize: 10,
    color: '#999',
    textAlign: 'center',
  },
  validity: {
    textAlign: 'center',
    fontSize: 10,
    color: '#667eea',
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  shareButton: {
    flex: 1,
    backgroundColor: '#667eea',
  },
  downloadButton: {
    flex: 1,
    borderColor: '#667eea',
  },
  logoutButton: {
    marginHorizontal: 16,
    marginBottom: 40,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop:15,
  },
  logoutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default DigitalIDCard;