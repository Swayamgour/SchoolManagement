// src/screens/parent/ParentProfileScreen.tsx
import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Modal,
    Alert,
    Switch,
    Image,
    Dimensions,
    Animated,
    ActivityIndicator,
} from 'react-native';
import { Card, Button,  Avatar, Divider, Badge } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import * as ImagePicker from 'react-native-image-picker';
// import AsyncStorage from '@react-native-async-storage/async-storage';
import moment from 'moment';

const { width } = Dimensions.get('window');

const ParentProfileScreen = ({navigation , onLogout}: any) => {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [editMode, setEditMode] = useState(false);
    const [editedProfile, setEditedProfile] = useState<any>({});
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [notifications, setNotifications] = useState({
        email: true,
        push: true,
        attendanceAlerts: true,
        performanceAlerts: true,
        examAlerts: true,
        feeReminders: true,
        newsletter: false,
    });
    const [darkMode, setDarkMode] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [activeTab, setActiveTab] = useState('profile');
    const [animatedValue] = useState(new Animated.Value(0));
    const [children, setChildren] = useState([
        {
            id: 1,
            name: 'Rahul Sharma',
            class: 'Class 10 - A',
            rollNo: '25',
            avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
        },
        // {
        //     id: 2,
        //     name: 'Priya Sharma',
        //     class: 'Class 8 - B',
        //     rollNo: '12',
        //     avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
        // },
    ]);

    useEffect(() => {
        fetchProfile();
        animateStats();
    }, []);

    const animateStats = () => {
        Animated.spring(animatedValue, {
            toValue: 1,
            friction: 3,
            useNativeDriver: true,
        }).start();
    };

    const fetchProfile = async () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            const mockProfile: any = {
                id: 'P001',
                name: 'Rajesh Sharma',
                email: 'rajesh.sharma@example.com',
                phone: '+91 98765 43210',
                alternatePhone: '+91 98765 12345',
                dateOfBirth: '1980-05-15',
                gender: 'Male',
                occupation: 'Software Engineer',
                company: 'Tech Solutions Ltd.',
                address: '123, Green Park, New Delhi - 110001',
                city: 'New Delhi',
                state: 'Delhi',
                pincode: '110001',
                avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
                joinDate: '2023-04-01',
                role: 'parent',
                bio: 'Dedicated parent committed to children\'s education. Always available for school activities.',
                bloodGroup: 'B+',
                emergencyContact: {
                    name: 'Neha Sharma',
                    relationship: 'Spouse',
                    phone: '+91 98765 54321',
                },
                linkedChildren: [1, 2],
                stats: {
                    meetingsAttended: 12,
                    messagesSent: 45,
                    feePayments: 8,
                    schoolInvolvement: 'High',
                },
            };
            setProfile(mockProfile);
            setEditedProfile(mockProfile);
            setLoading(false);
        }, 1000);
    };

    const handleUpdateProfile = async () => {
        setLoading(true);
        setTimeout(() => {
            setProfile(editedProfile);
            setEditMode(false);
            setLoading(false);
            Alert.alert('Success', 'Profile updated successfully!');
        }, 1500);
    };

    const handleChangePassword = async () => {
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            Alert.alert('Error', 'New passwords do not match');
            return;
        }
        if (passwordData.newPassword.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        setTimeout(() => {
            setShowPasswordModal(false);
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setLoading(false);
            Alert.alert('Success', 'Password changed successfully!');
        }, 1500);
    };

    const handleImageUpload = () => {
        const options = {
            mediaType: 'photo',
            includeBase64: false,
            maxHeight: 500,
            maxWidth: 500,
            quality: 0.8,
        };

        // ImagePicker.launchImageLibrary(options, (response) => {
        //     if (response.didCancel) {
        //         console.log('User cancelled image picker');
        //     } else if (response.error) {
        //         console.log('ImagePicker Error: ', response.error);
        //         Alert.alert('Error', 'Failed to pick image');
        //     } else if (response.assets && response.assets[0]) {
        //         setUploading(true);
        //         setTimeout(() => {
        //             setEditedProfile({ ...editedProfile, avatar: response.assets[0].uri });
        //             setUploading(false);
        //             Alert.alert('Success', 'Profile picture updated!');
        //         }, 1000);
        //     }
        // });
    };

  

    const StatCard = ({ icon, value, label, color }: any) => (
        <View style={[styles.statCard, { borderTopColor: color }]}>
            <Icon name={icon} size={24} color={color} />
            <Text style={[styles.statValue, { color }]}>{value}</Text>
            <Text style={styles.statLabel}>{label}</Text>
        </View>
    );

    const scale = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0.95, 1],
    });
    console.log(
        loading, profile
    )

    // if (loading && !profile) {
        
    //     console.log('if')
    //     return (
    //         <View style={styles.loadingContainer}>

    //             <ActivityIndicator size="large" color="#667eea" />
    //             <Text style={styles.loadingText}>Loading profile...</Text>
    //         </View>
    //     );
    // }

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
            // refreshControl={
            //     <ActivityIndicator size="small" color="#667eea" />
            // }
        >
            {/* Header */}
            <LinearGradient
                colors={['#667eea', '#764ba2']}
                style={styles.header}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
            >
                <View style={styles.headerPattern}>
                    <Icon name="account-group" size={50} color="rgba(255,255,255,0.1)" style={styles.pattern1} />
                    <Icon name="heart" size={30} color="rgba(255,255,255,0.1)" style={styles.pattern2} />
                    <Icon name="school" size={40} color="rgba(255,255,255,0.1)" style={styles.pattern3} />
                </View>

                <View style={styles.headerContent}>
                    {/* <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Icon name="arrow-left" size={24} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>My Profile</Text>
                    <TouchableOpacity onPress={() => setEditMode(!editMode)} style={styles.editButton}>
                        <Icon name={editMode ? "close" : "pencil"} size={22} color="#fff" />
                    </TouchableOpacity> */}
                </View>
            </LinearGradient>

            {/* Profile Image Section */}
            <Animated.View style={[styles.profileImageContainer, { transform: [{ scale }] }]}>
                <TouchableOpacity onPress={handleImageUpload} disabled={!editMode}>
                    <View style={styles.profileImageWrapper}>
                        {profile?.avatar ? (
                            <Image source={{ uri: profile.avatar }} style={styles.profileImage} />
                        ) : (
                            <View style={styles.profileImagePlaceholder}>
                                <Icon name="account" size={60} color="#fff" />
                            </View>
                        )}
                        {editMode && (
                            <View style={styles.cameraIcon}>
                                <Icon name="camera" size={20} color="#fff" />
                            </View>
                        )}
                    </View>
                </TouchableOpacity>
                {uploading && (
                    <View style={styles.uploadingOverlay}>
                        <ActivityIndicator size="small" color="#fff" />
                    </View>
                )}
                <Text style={styles.profileName}>{profile?.name}</Text>
                <Text style={styles.profileRole}>Parent • Member since {moment(profile?.joinDate).format('YYYY')}</Text>
                <View style={styles.verificationBadge}>
                    <Icon name="check-circle" size={16} color="#10b981" />
                    <Text style={styles.verificationText}>Verified Parent</Text>
                </View>
            </Animated.View>

            {/* Tab Navigation */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'profile' && styles.activeTab]}
                    onPress={() => setActiveTab('profile')}
                >
                    <Icon name="account" size={20} color={activeTab === 'profile' ? '#667eea' : '#999'} />
                    <Text style={[styles.tabText, activeTab === 'profile' && styles.activeTabText]}>Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'children' && styles.activeTab]}
                    onPress={() => setActiveTab('children')}
                >
                    <Icon name="account-child" size={20} color={activeTab === 'children' ? '#667eea' : '#999'} />
                    <Text style={[styles.tabText, activeTab === 'children' && styles.activeTabText]}>Children</Text>
                </TouchableOpacity>
                {/* <TouchableOpacity
                    style={[styles.tab, activeTab === 'settings' && styles.activeTab]}
                    onPress={() => setActiveTab('settings')}
                >
                    <Icon name="cog" size={20} color={activeTab === 'settings' ? '#667eea' : '#999'} />
                    <Text style={[styles.tabText, activeTab === 'settings' && styles.activeTabText]}>Settings</Text>
                </TouchableOpacity> */}
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'security' && styles.activeTab]}
                    onPress={() => setActiveTab('security')}
                >
                    <Icon name="shield-account" size={20} color={activeTab === 'security' ? '#667eea' : '#999'} />
                    <Text style={[styles.tabText, activeTab === 'security' && styles.activeTabText]}>Security</Text>
                </TouchableOpacity>
            </View>

            {activeTab === 'profile' && (
                <>
                    {/* Stats Cards */}
                    <View style={styles.statsContainer}>
                        <StatCard icon="calendar-check" value={profile?.stats.meetingsAttended} label="Meetings" color="#10b981" />
                        <StatCard icon="message" value={profile?.stats.messagesSent} label="Messages" color="#667eea" />
                        <StatCard icon="cash" value={profile?.stats.feePayments} label="Payments" color="#f59e0b" />
                        <StatCard icon="star" value={profile?.stats.schoolInvolvement} label="Involvement" color="#8b5cf6" />
                    </View>

                    {/* Personal Information */}
                    <Card style={styles.infoCard}>
                        <LinearGradient
                            colors={['#fff', '#f8f9fa']}
                            style={styles.cardGradient}
                        >
                            <Card.Title
                                title="Personal Information"
                                titleStyle={styles.cardTitle}
                                left={(props) => <View style={styles.cardIcon}><Icon name="account-details" size={22} color="#667eea" /></View>}
                            />
                            <Divider />
                            <Card.Content style={styles.infoContent}>
                                {editMode ? (
                                    <>
                                        <View style={styles.inputGroup}>
                                            <Text style={styles.inputLabel}>Full Name</Text>
                                            <TextInput
                                                style={styles.input}
                                                value={editedProfile.name}
                                                onChangeText={(text) => setEditedProfile({ ...editedProfile, name: text })}
                                                placeholder="Enter full name"
                                            />
                                        </View>
                                        <View style={styles.inputGroup}>
                                            <Text style={styles.inputLabel}>Email</Text>
                                            <TextInput
                                                style={styles.input}
                                                value={editedProfile.email}
                                                onChangeText={(text) => setEditedProfile({ ...editedProfile, email: text })}
                                                placeholder="Enter email"
                                                keyboardType="email-address"
                                            />
                                        </View>
                                        <View style={styles.inputGroup}>
                                            <Text style={styles.inputLabel}>Phone Number</Text>
                                            <TextInput
                                                style={styles.input}
                                                value={editedProfile.phone}
                                                onChangeText={(text) => setEditedProfile({ ...editedProfile, phone: text })}
                                                placeholder="Enter phone number"
                                                keyboardType="phone-pad"
                                            />
                                        </View>
                                        <View style={styles.inputGroup}>
                                            <Text style={styles.inputLabel}>Alternate Phone</Text>
                                            <TextInput
                                                style={styles.input}
                                                value={editedProfile.alternatePhone}
                                                onChangeText={(text) => setEditedProfile({ ...editedProfile, alternatePhone: text })}
                                                placeholder="Enter alternate phone"
                                                keyboardType="phone-pad"
                                            />
                                        </View>
                                        <View style={styles.inputGroup}>
                                            <Text style={styles.inputLabel}>Date of Birth</Text>
                                            <TextInput
                                                style={styles.input}
                                                value={editedProfile.dateOfBirth}
                                                onChangeText={(text) => setEditedProfile({ ...editedProfile, dateOfBirth: text })}
                                                placeholder="YYYY-MM-DD"
                                            />
                                        </View>
                                        <View style={styles.inputGroup}>
                                            <Text style={styles.inputLabel}>Blood Group</Text>
                                            <TextInput
                                                style={styles.input}
                                                value={editedProfile.bloodGroup}
                                                onChangeText={(text) => setEditedProfile({ ...editedProfile, bloodGroup: text })}
                                                placeholder="Enter blood group"
                                            />
                                        </View>
                                    </>
                                ) : (
                                    <>
                                        <InfoRow icon="email" label="Email" value={profile?.email} />
                                        <InfoRow icon="phone" label="Phone" value={profile?.phone} />
                                        <InfoRow icon="phone" label="Alternate Phone" value={profile?.alternatePhone} />
                                        <InfoRow icon="cake" label="Date of Birth" value={moment(profile?.dateOfBirth).format('MMMM DD, YYYY')} />
                                        <InfoRow icon="water" label="Blood Group" value={profile?.bloodGroup} />
                                        <InfoRow icon="gender-male-female" label="Gender" value={profile?.gender} />
                                    </>
                                )}
                            </Card.Content>
                        </LinearGradient>
                    </Card>

                    {/* Professional Information */}
                    <Card style={styles.infoCard}>
                        <LinearGradient
                            colors={['#fff', '#f8f9fa']}
                            style={styles.cardGradient}
                        >
                            <Card.Title
                                title="Professional Information"
                                titleStyle={styles.cardTitle}
                                left={(props) => <View style={styles.cardIcon}><Icon name="briefcase" size={22} color="#667eea" /></View>}
                            />
                            <Divider />
                            <Card.Content style={styles.infoContent}>
                                {editMode ? (
                                    <>
                                        <View style={styles.inputGroup}>
                                            <Text style={styles.inputLabel}>Occupation</Text>
                                            <TextInput
                                                style={styles.input}
                                                value={editedProfile.occupation}
                                                onChangeText={(text) => setEditedProfile({ ...editedProfile, occupation: text })}
                                                placeholder="Enter occupation"
                                            />
                                        </View>
                                        <View style={styles.inputGroup}>
                                            <Text style={styles.inputLabel}>Company</Text>
                                            <TextInput
                                                style={styles.input}
                                                value={editedProfile.company}
                                                onChangeText={(text) => setEditedProfile({ ...editedProfile, company: text })}
                                                placeholder="Enter company name"
                                            />
                                        </View>
                                    </>
                                ) : (
                                    <>
                                        <InfoRow icon="briefcase" label="Occupation" value={profile?.occupation} />
                                        <InfoRow icon="office-building" label="Company" value={profile?.company} />
                                    </>
                                )}
                            </Card.Content>
                        </LinearGradient>
                    </Card>

                    {/* Address Information */}
                    <Card style={styles.infoCard}>
                        <LinearGradient
                            colors={['#fff', '#f8f9fa']}
                            style={styles.cardGradient}
                        >
                            <Card.Title
                                title="Address Information"
                                titleStyle={styles.cardTitle}
                                left={(props) => <View style={styles.cardIcon}><Icon name="map-marker" size={22} color="#667eea" /></View>}
                            />
                            <Divider />
                            <Card.Content style={styles.infoContent}>
                                {editMode ? (
                                    <>
                                        <View style={styles.inputGroup}>
                                            <Text style={styles.inputLabel}>Address</Text>
                                            <TextInput
                                                style={[styles.input, styles.textArea]}
                                                value={editedProfile.address}
                                                onChangeText={(text) => setEditedProfile({ ...editedProfile, address: text })}
                                                placeholder="Enter address"
                                                multiline
                                                numberOfLines={2}
                                            />
                                        </View>
                                        <View style={styles.rowInput}>
                                            <View style={[styles.inputGroup, { flex: 1 }]}>
                                                <Text style={styles.inputLabel}>City</Text>
                                                <TextInput
                                                    style={styles.input}
                                                    value={editedProfile.city}
                                                    onChangeText={(text) => setEditedProfile({ ...editedProfile, city: text })}
                                                    placeholder="City"
                                                />
                                            </View>
                                            <View style={[styles.inputGroup, { flex: 1 }]}>
                                                <Text style={styles.inputLabel}>State</Text>
                                                <TextInput
                                                    style={styles.input}
                                                    value={editedProfile.state}
                                                    onChangeText={(text) => setEditedProfile({ ...editedProfile, state: text })}
                                                    placeholder="State"
                                                />
                                            </View>
                                        </View>
                                        <View style={styles.inputGroup}>
                                            <Text style={styles.inputLabel}>Pincode</Text>
                                            <TextInput
                                                style={styles.input}
                                                value={editedProfile.pincode}
                                                onChangeText={(text) => setEditedProfile({ ...editedProfile, pincode: text })}
                                                placeholder="Pincode"
                                                keyboardType="numeric"
                                            />
                                        </View>
                                    </>
                                ) : (
                                    <>
                                        <InfoRow icon="map-marker" label="Address" value={profile?.address} multiline />
                                        <InfoRow icon="city" label="City" value={profile?.city} />
                                        <InfoRow icon="state" label="State" value={profile?.state} />
                                        <InfoRow icon="post" label="Pincode" value={profile?.pincode} />
                                    </>
                                )}
                            </Card.Content>
                        </LinearGradient>
                    </Card>

                    {/* Emergency Contact */}
                    <Card style={styles.infoCard}>
                        <LinearGradient
                            colors={['#fff', '#f8f9fa']}
                            style={styles.cardGradient}
                        >
                            <Card.Title
                                title="Emergency Contact"
                                titleStyle={styles.cardTitle}
                                left={(props) => <View style={styles.cardIcon}><Icon name="emergency" size={22} color="#ef4444" /></View>}
                            />
                            <Divider />
                            <Card.Content style={styles.infoContent}>
                                <InfoRow icon="account" label="Name" value={profile?.emergencyContact.name} />
                                <InfoRow icon="account-group" label="Relationship" value={profile?.emergencyContact.relationship} />
                                <InfoRow icon="phone" label="Phone" value={profile?.emergencyContact.phone} />
                            </Card.Content>
                        </LinearGradient>
                    </Card>

                    {/* Bio */}
                    <Card style={styles.infoCard}>
                        <LinearGradient
                            colors={['#fff', '#f8f9fa']}
                            style={styles.cardGradient}
                        >
                            <Card.Title
                                title="About Me"
                                titleStyle={styles.cardTitle}
                                left={(props) => <View style={styles.cardIcon}><Icon name="information" size={22} color="#667eea" /></View>}
                            />
                            <Divider />
                            <Card.Content style={styles.infoContent}>
                                {editMode ? (
                                    <View style={styles.inputGroup}>
                                        <TextInput
                                            style={[styles.input, styles.textArea]}
                                            value={editedProfile.bio}
                                            onChangeText={(text) => setEditedProfile({ ...editedProfile, bio: text })}
                                            placeholder="Tell something about yourself"
                                            multiline
                                            numberOfLines={4}
                                        />
                                    </View>
                                ) : (
                                    <Text style={styles.bioText}>{profile?.bio}</Text>
                                )}
                            </Card.Content>
                        </LinearGradient>
                    </Card>

                    {editMode && (
                        <View style={styles.actionButtons}>
                            <Button
                                mode="contained"
                                onPress={handleUpdateProfile}
                                style={styles.saveButton}
                                loading={loading}
                                icon="content-save"
                                buttonColor="#667eea"
                            >
                                Save Changes
                            </Button>
                            <Button
                                mode="outlined"
                                onPress={() => {
                                    setEditMode(false);
                                    setEditedProfile(profile);
                                }}
                                style={styles.cancelButton}
                                textColor="#ef4444"
                            >
                                Cancel
                            </Button>
                        </View>
                    )}
                </>
            )}

            {activeTab === 'children' && (
                <>
                    <Card style={styles.infoCard}>
                        <LinearGradient
                            colors={['#fff', '#f8f9fa']}
                            style={styles.cardGradient}
                        >
                            <Card.Title
                                title="My Children"
                                titleStyle={styles.cardTitle}
                                left={(props) => <View style={styles.cardIcon}><Icon name="account-child" size={22} color="#667eea" /></View>}
                            />
                            <Divider />
                            <Card.Content>
                                {children.map((child) => (
                                    <TouchableOpacity key={child.id} style={styles.childCard} activeOpacity={0.9}>
                                        <LinearGradient
                                            colors={['#f8f9fa', '#fff']}
                                            style={styles.childGradient}
                                        >
                                            <Image source={{ uri: child.avatar }} style={styles.childAvatar} />
                                            <View style={styles.childInfo}>
                                                <Text style={styles.childName}>{child.name}</Text>
                                                <View style={styles.childDetails}>
                                                    <Badge style={styles.childClassBadge}>
                                                        <Icon name="school" size={12} color="#667eea" />
                                                        <Text style={styles.childClassText}>{child.class}</Text>
                                                    </Badge>
                                                    <Badge style={styles.childRollBadge}>
                                                        <Icon name="numeric" size={12} color="#667eea" />
                                                        <Text style={styles.childRollText}>Roll: {child.rollNo}</Text>
                                                    </Badge>
                                                </View>
                                            </View>
                                            <Icon name="chevron-right" size={24} color="#ccc" />
                                        </LinearGradient>
                                    </TouchableOpacity>
                                ))}

                                <TouchableOpacity style={styles.addChildButton}>
                                    <LinearGradient
                                        colors={['#667eea15', '#667eea05']}
                                        style={styles.addChildGradient}
                                    >
                                        <Icon name="plus-circle" size={24} color="#667eea" />
                                        <Text style={styles.addChildText}>Link Another Child</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </Card.Content>
                        </LinearGradient>
                    </Card>
                </>
            )}

            {activeTab === 'settings' && (
                <>
                    <Card style={styles.infoCard}>
                        <LinearGradient
                            colors={['#fff', '#f8f9fa']}
                            style={styles.cardGradient}
                        >
                            <Card.Title
                                title="Notification Preferences"
                                titleStyle={styles.cardTitle}
                                left={(props) => <View style={styles.cardIcon}><Icon name="bell" size={22} color="#667eea" /></View>}
                            />
                            <Divider />
                            <Card.Content>
                                <SettingSwitch
                                    icon="email"
                                    label="Email Notifications"
                                    value={notifications.email}
                                    onValueChange={(value: any) => setNotifications({ ...notifications, email: value })}
                                />
                                <SettingSwitch
                                    icon="cellphone"
                                    label="Push Notifications"
                                    value={notifications.push}
                                    onValueChange={(value: any) => setNotifications({ ...notifications, push: value })}
                                />
                                <SettingSwitch
                                    icon="calendar-alert"
                                    label="Attendance Alerts"
                                    value={notifications.attendanceAlerts}
                                    onValueChange={(value: any) => setNotifications({ ...notifications, attendanceAlerts: value })}
                                />
                                <SettingSwitch
                                    icon="chart-line"
                                    label="Performance Alerts"
                                    value={notifications.performanceAlerts}
                                    onValueChange={(value: any) => setNotifications({ ...notifications, performanceAlerts: value })}
                                />
                                <SettingSwitch
                                    icon="book-open"
                                    label="Exam Alerts"
                                    value={notifications.examAlerts}
                                    onValueChange={(value: any) => setNotifications({ ...notifications, examAlerts: value })}
                                />
                                <SettingSwitch
                                    icon="cash"
                                    label="Fee Reminders"
                                    value={notifications.feeReminders}
                                    onValueChange={(value: any) => setNotifications({ ...notifications, feeReminders: value })}
                                />
                                <SettingSwitch
                                    icon="newspaper"
                                    label="Newsletter"
                                    value={notifications.newsletter}
                                    onValueChange={(value: any) => setNotifications({ ...notifications, newsletter: value })}
                                />
                            </Card.Content>
                        </LinearGradient>
                    </Card>

                    <Card style={styles.infoCard}>
                        <LinearGradient
                            colors={['#fff', '#f8f9fa']}
                            style={styles.cardGradient}
                        >
                            <Card.Title
                                title="App Preferences"
                                titleStyle={styles.cardTitle}
                                left={(props) => <View style={styles.cardIcon}><Icon name="theme-light-dark" size={22} color="#667eea" /></View>}
                            />
                            <Divider />
                            <Card.Content>
                                <SettingSwitch
                                    icon="weather-night"
                                    label="Dark Mode"
                                    value={darkMode}
                                    onValueChange={(value: any) => setDarkMode(value)}
                                />
                                <TouchableOpacity style={styles.settingItem}>
                                    <Icon name="language" size={24} color="#667eea" />
                                    <Text style={styles.settingLabel}>Language</Text>
                                    <Text style={styles.settingValue}>English</Text>
                                    <Icon name="chevron-right" size={20} color="#ccc" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.settingItem}>
                                    <Icon name="database" size={24} color="#667eea" />
                                    <Text style={styles.settingLabel}>Storage Usage</Text>
                                    <Text style={styles.settingValue}>156 MB</Text>
                                    <Icon name="chevron-right" size={20} color="#ccc" />
                                </TouchableOpacity>
                            </Card.Content>
                        </LinearGradient>
                    </Card>

                    <Card style={styles.infoCard}>
                        <LinearGradient
                            colors={['#fff', '#f8f9fa']}
                            style={styles.cardGradient}
                        >
                            <Card.Title
                                title="About"
                                titleStyle={styles.cardTitle}
                                left={(props) => <View style={styles.cardIcon}><Icon name="information" size={22} color="#667eea" /></View>}
                            />
                            <Divider />
                            <Card.Content>
                                <TouchableOpacity style={styles.settingItem}>
                                    <Icon name="application" size={24} color="#667eea" />
                                    <Text style={styles.settingLabel}>App Version</Text>
                                    <Text style={styles.settingValue}>1.0.0</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.settingItem}>
                                    <Icon name="file-document" size={24} color="#667eea" />
                                    <Text style={styles.settingLabel}>Terms & Conditions</Text>
                                    <Icon name="chevron-right" size={20} color="#ccc" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.settingItem}>
                                    <Icon name="shield-lock" size={24} color="#667eea" />
                                    <Text style={styles.settingLabel}>Privacy Policy</Text>
                                    <Icon name="chevron-right" size={20} color="#ccc" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.settingItem}>
                                    <Icon name="help-circle" size={24} color="#667eea" />
                                    <Text style={styles.settingLabel}>Help & Support</Text>
                                    <Icon name="chevron-right" size={20} color="#ccc" />
                                </TouchableOpacity>
                            </Card.Content>
                        </LinearGradient>
                    </Card>
                </>
            )}

            {activeTab === 'security' && (
                <>
                    <Card style={styles.infoCard}>
                        <LinearGradient
                            colors={['#fff', '#f8f9fa']}
                            style={styles.cardGradient}
                        >
                            <Card.Title
                                title="Security"
                                titleStyle={styles.cardTitle}
                                left={(props) => <View style={styles.cardIcon}><Icon name="shield-account" size={22} color="#667eea" /></View>}
                            />
                            <Divider />
                            <Card.Content>
                                <TouchableOpacity
                                    style={styles.settingItem}
                                    onPress={() => setShowPasswordModal(true)}
                                >
                                    <Icon name="lock-reset" size={24} color="#667eea" />
                                    <Text style={styles.settingLabel}>Change Password</Text>
                                    <Icon name="chevron-right" size={20} color="#ccc" />
                                </TouchableOpacity>

                                <SettingSwitch
                                    icon="fingerprint"
                                    label="Biometric Login"
                                    value={true}
                                    onValueChange={() => { }}
                                />

                                <SettingSwitch
                                    icon="two-factor-authentication"
                                    label="Two-Factor Authentication"
                                    value={false}
                                    onValueChange={() => { }}
                                />

                                <TouchableOpacity style={styles.settingItem}>
                                    <Icon name="devices" size={24} color="#667eea" />
                                    <Text style={styles.settingLabel}>Active Sessions</Text>
                                    <Text style={styles.settingValue}>2 devices</Text>
                                    <Icon name="chevron-right" size={20} color="#ccc" />
                                </TouchableOpacity>
                            </Card.Content>
                        </LinearGradient>
                    </Card>

                    <Card style={styles.infoCard}>
                        <LinearGradient
                            colors={['#fff', '#f8f9fa']}
                            style={styles.cardGradient}
                        >
                            <Card.Title
                                title="Data Management"
                                titleStyle={styles.cardTitle}
                                left={(props) => <View style={styles.cardIcon}><Icon name="database" size={22} color="#667eea" /></View>}
                            />
                            <Divider />
                            <Card.Content>
                                <TouchableOpacity style={styles.settingItem}>
                                    <Icon name="download" size={24} color="#667eea" />
                                    <Text style={styles.settingLabel}>Export My Data</Text>
                                    <Icon name="chevron-right" size={20} color="#ccc" />
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.settingItem}>
                                    <Icon name="delete" size={24} color="#ef4444" />
                                    <Text style={[styles.settingLabel, { color: '#ef4444' }]}>Delete Account</Text>
                                    <Icon name="chevron-right" size={20} color="#ccc" />
                                </TouchableOpacity>
                            </Card.Content>
                        </LinearGradient>
                    </Card>
                </>
            )}

            {/* Logout Button */}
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

            {/* Change Password Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={showPasswordModal}
                onRequestClose={() => setShowPasswordModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <LinearGradient
                            colors={['#667eea', '#764ba2']}
                            style={styles.modalHeader}
                        >
                            <Text style={styles.modalTitle}>Change Password</Text>
                            <TouchableOpacity onPress={() => setShowPasswordModal(false)}>
                                <Icon name="close" size={24} color="#fff" />
                            </TouchableOpacity>
                        </LinearGradient>

                        <View style={styles.modalBody}>
                            <View style={styles.inputGroup}>
                                <Text style={styles.inputLabel}>Current Password</Text>
                                <TextInput
                                    style={styles.input}
                                    secureTextEntry
                                    value={passwordData.currentPassword}
                                    onChangeText={(text) => setPasswordData({ ...passwordData, currentPassword: text })}
                                    placeholder="Enter current password"
                                />
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.inputLabel}>New Password</Text>
                                <TextInput
                                    style={styles.input}
                                    secureTextEntry
                                    value={passwordData.newPassword}
                                    onChangeText={(text) => setPasswordData({ ...passwordData, newPassword: text })}
                                    placeholder="Enter new password"
                                />
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.inputLabel}>Confirm New Password</Text>
                                <TextInput
                                    style={styles.input}
                                    secureTextEntry
                                    value={passwordData.confirmPassword}
                                    onChangeText={(text) => setPasswordData({ ...passwordData, confirmPassword: text })}
                                    placeholder="Confirm new password"
                                />
                            </View>
                        </View>

                        <View style={styles.modalFooter}>
                            <Button
                                mode="outlined"
                                onPress={() => setShowPasswordModal(false)}
                                style={styles.modalCancelButton}
                                textColor="#ef4444"
                            >
                                Cancel
                            </Button>
                            <Button
                                mode="contained"
                                onPress={handleChangePassword}
                                loading={loading}
                                style={styles.modalConfirmButton}
                                buttonColor="#667eea"
                            >
                                Update Password
                            </Button>
                        </View>
                    </View>
                </View>
            </Modal>
        </ScrollView>
    );
};

// Helper Components
const InfoRow = ({ icon, label, value, multiline }: any) => (
    <View style={[styles.infoRow, multiline && styles.infoRowMultiline]}>
        <Icon name={icon} size={20} color="#667eea" style={styles.infoIcon} />
        <View style={styles.infoTextContainer}>
            <Text style={styles.infoLabel}>{label}</Text>
            <Text style={styles.infoValue}>{value || 'Not provided'}</Text>
        </View>
    </View>
);

const SettingSwitch = ({ icon, label, value, onValueChange }: any) => (
    <View style={styles.settingItem}>
        <Icon name={icon} size={24} color="#667eea" />
        <Text style={styles.settingLabel}>{label}</Text>
        <Switch
            value={value}
            onValueChange={onValueChange}
            trackColor={{ false: '#ccc', true: '#667eea' }}
            thumbColor={value ? '#fff' : '#f4f3f4'}
        />
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        color: '#667eea',
    },
    header: {
        paddingTop: 50,
        paddingBottom: 30,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 35,
        borderBottomRightRadius: 35,
        position: 'relative',
        overflow: 'hidden',
    },
    headerPattern: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    pattern1: {
        position: 'absolute',
        top: 20,
        right: 20,
        opacity: 0.3,
    },
    pattern2: {
        position: 'absolute',
        bottom: 30,
        left: 10,
        opacity: 0.2,
    },
    pattern3: {
        position: 'absolute',
        top: 100,
        left: 50,
        opacity: 0.15,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    editButton: {
        padding: 8,
    },
    profileImageContainer: {
        alignItems: 'center',
        marginTop: -40,
        marginBottom: 20,
    },
    profileImageWrapper: {
        position: 'relative',
    },
    profileImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: '#fff',
    },
    profileImagePlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#667eea',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: '#fff',
    },
    cameraIcon: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#667eea',
        borderRadius: 20,
        padding: 6,
        borderWidth: 2,
        borderColor: '#fff',
    },
    uploadingOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 12,
    },
    profileRole: {
        fontSize: 14,
        color: '#667eea',
        marginTop: 4,
    },
    verificationBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#d1fae5',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        marginTop: 8,
        gap: 4,
    },
    verificationText: {
        fontSize: 11,
        color: '#10b981',
        fontWeight: '500',
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        marginHorizontal: 16,
        marginBottom: 16,
        borderRadius: 12,
        padding: 4,
        elevation: 2,
    },
    tab: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        borderRadius: 8,
        gap: 6,
    },
    activeTab: {
        backgroundColor: '#f0e6ff',
    },
    tabText: {
        fontSize: 12,
        color: '#999',
    },
    activeTabText: {
        color: '#667eea',
        fontWeight: '500',
    },
    statsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 16,
        gap: 12,
        marginBottom: 16,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
        borderTopWidth: 3,
        elevation: 2,
    },
    statValue: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 8,
    },
    statLabel: {
        fontSize: 11,
        color: '#666',
        marginTop: 4,
    },
    infoCard: {
        marginHorizontal: 16,
        marginBottom: 16,
        borderRadius: 20,
        overflow: 'hidden',
        elevation: 4,
    },
    cardGradient: {
        paddingVertical: 8,
    },
    cardIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#667eea15',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    infoContent: {
        padding: 16,
    },
    infoRow: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    infoRowMultiline: {
        alignItems: 'flex-start',
    },
    infoIcon: {
        marginRight: 12,
        marginTop: 2,
    },
    infoTextContainer: {
        flex: 1,
    },
    infoLabel: {
        fontSize: 12,
        color: '#999',
        marginBottom: 2,
    },
    infoValue: {
        fontSize: 14,
        color: '#333',
        lineHeight: 20,
    },
    bioText: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
    inputGroup: {
        marginBottom: 16,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderRadius: 8,
        padding: 12,
        fontSize: 14,
        backgroundColor: '#fff',
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    rowInput: {
        flexDirection: 'row',
        gap: 12,
    },
    actionButtons: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        marginBottom: 30,
        gap: 12,
    },
    saveButton: {
        flex: 1,
        borderRadius: 10,
    },
    cancelButton: {
        flex: 1,
        borderRadius: 10,
        borderColor: '#ef4444',
    },
    childCard: {
        marginBottom: 12,
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 2,
    },
    childGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        gap: 12,
    },
    childAvatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    childInfo: {
        flex: 1,
    },
    childName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    childDetails: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 6,
    },
    childClassBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: '#f0e6ff',
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    childClassText: {
        fontSize: 10,
        color: '#667eea',
    },
    childRollBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: '#f0e6ff',
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    childRollText: {
        fontSize: 10,
        color: '#667eea',
    },
    addChildButton: {
        marginTop: 8,
        borderRadius: 16,
        overflow: 'hidden',
    },
    addChildGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        gap: 8,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderStyle: 'dashed',
    },
    addChildText: {
        fontSize: 14,
        color: '#667eea',
        fontWeight: '500',
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    settingLabel: {
        flex: 1,
        fontSize: 15,
        color: '#333',
        marginLeft: 12,
    },
    settingValue: {
        fontSize: 14,
        color: '#999',
        marginRight: 8,
    },
    logoutButton: {
        marginHorizontal: 16,
        marginBottom: 40,
        borderRadius: 12,
        overflow: 'hidden',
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
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderRadius: 24,
        width: '90%',
        overflow: 'hidden',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    modalBody: {
        padding: 20,
    },
    modalFooter: {
        flexDirection: 'row',
        padding: 20,
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    modalCancelButton: {
        flex: 1,
        borderRadius: 10,
        borderColor: '#ef4444',
    },
    modalConfirmButton: {
        flex: 1,
        borderRadius: 10,
    },
});

export default ParentProfileScreen;