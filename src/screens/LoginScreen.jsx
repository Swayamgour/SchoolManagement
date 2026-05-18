// src/screens/auth/LoginScreen.tsx
import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Image,
    Dimensions,
    Animated,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { TextInput, Button,  Snackbar } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLoginMutation } from '../redux/api';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
    const [studentId, setStudentId] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loginMethod, setLoginMethod] = useState('id'); // 'id' or 'otp'
    const [selectedRole, setSelectedRole] = useState('student'); // 'student' or 'parent'
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');
    const [showError, setShowError] = useState(false);

    // Animation values
    const fadeAnim = useState(new Animated.Value(0))[0];
    const slideAnim = useState(new Animated.Value(50))[0];
    const scaleAnim = useState(new Animated.Value(0.95))[0];


    const [login, { isLoading }] = useLoginMutation()

    useEffect(() => {
        // Start animations
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.spring(slideAnim, {
                toValue: 0,
                friction: 8,
                tension: 40,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 8,
                tension: 40,
                useNativeDriver: true,
            }),
        ]).start();

        // Check for saved credentials
        checkSavedCredentials();
    }, []);

    const checkSavedCredentials = async () => {
        try {
            const savedRole = await AsyncStorage.getItem('userRole');
            const savedId = await AsyncStorage.getItem('userId');
            const savedPassword = await AsyncStorage.getItem('userPassword');

            if (savedRole && savedId && savedPassword) {
                setSelectedRole(savedRole);
                setStudentId(savedId);
                setPassword(savedPassword);
                setRememberMe(true);
            }
        } catch (error) {
            console.log('Error loading saved credentials:', error);
        }
    };

    const handleLogin = async () => {
        // ✅ Validation
        if (!studentId.trim()) {
            setError('Please enter your Email');
            setShowError(true);
            return;
        }

        if (!password.trim()) {
            setError('Please enter your password');
            setShowError(true);
            return;
        }

        try {
            setError('');

            // 🔥 API Call
            const res = await login({
                email: studentId,   // 👈 map your field
                password: password,
            }).unwrap();

            console.log('Login Success:', res);

            // ✅ Save if remember me
            if (rememberMe) {
                await AsyncStorage.setItem('token', res.token || 'dummy-token');
                await AsyncStorage.setItem('role', selectedRole);
            }

            // ✅ Navigate
            navigation.replace('App', { role: selectedRole });

        } catch (err) {
            console.log('Login Error:', err);

            setError(
                err?.data?.message || 'Invalid credentials. Please try again.'
            );
            setShowError(true);
        }
    };

   

    return (
        <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.container}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Animated Logo Section */}
                    <Animated.View
                        style={[
                            styles.logoContainer,
                            {
                                opacity: fadeAnim,
                                transform: [{ scale: scaleAnim }]
                            }
                        ]}
                    >
                        <LinearGradient
                            colors={['#fff', '#f0f0f0']}
                            style={styles.logoCircle}
                        >
                            <Icon name="school" size={60} color="#667eea" />
                        </LinearGradient>
                        <Text style={styles.title}>School Connect</Text>
                        <Text style={styles.subtitle}>Your Learning Companion</Text>
                    </Animated.View>

                    {/* Role Selection */}
                    <Animated.View
                        style={[
                            styles.roleContainer,
                            {
                                opacity: fadeAnim,
                                transform: [{ translateY: slideAnim }]
                            }
                        ]}
                    >
                        <Text style={styles.roleTitle}>Select Role</Text>
                        <View style={styles.roleButtons}>
                            <TouchableOpacity
                                style={[
                                    styles.roleButton,
                                    selectedRole === 'student' && styles.activeRoleButton
                                ]}
                                onPress={() => setSelectedRole('student')}
                            >
                                <LinearGradient
                                    colors={selectedRole === 'student' ? ['#667eea', '#764ba2'] : ['#fff', '#f8f9fa']}
                                    style={styles.roleGradient}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                >
                                    <Icon
                                        name="account-school"
                                        size={28}
                                        color={selectedRole === 'student' ? '#fff' : '#667eea'}
                                    />
                                    <Text
                                        style={[
                                            styles.roleText,
                                            selectedRole === 'student' && styles.activeRoleText
                                        ]}
                                    >
                                        Student
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[
                                    styles.roleButton,
                                    selectedRole === 'parent' && styles.activeRoleButton
                                ]}
                                onPress={() => setSelectedRole('parent')}
                            >
                                <LinearGradient
                                    colors={selectedRole === 'parent' ? ['#667eea', '#764ba2'] : ['#fff', '#f8f9fa']}
                                    style={styles.roleGradient}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                >
                                    <Icon
                                        name="account-group"
                                        size={28}
                                        color={selectedRole === 'parent' ? '#fff' : '#667eea'}
                                    />
                                    <Text
                                        style={[
                                            styles.roleText,
                                            selectedRole === 'parent' && styles.activeRoleText
                                        ]}
                                    >
                                        Parent
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                </Animated.View>

                    {/* Login Card */}
                    <Animated.View
                        style={[
                            styles.loginCard,
                            {
                                opacity: fadeAnim,
                                transform: [{ translateY: slideAnim }]
                            }
                        ]}
                    >
                        {/* Login Method Toggle */}
                        <View style={styles.methodToggle}>
                            <TouchableOpacity
                                style={[styles.toggleBtn, loginMethod === 'id' && styles.activeToggle]}
                                onPress={() => setLoginMethod('id')}
                            >
                                <Text style={[styles.toggleText, loginMethod === 'id' && styles.activeToggleText]}>
                                    Student ID / Phone
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.toggleBtn, loginMethod === 'otp' && styles.activeToggle]}
                                onPress={() => setLoginMethod('otp')}
                            >
                                <Text style={[styles.toggleText, loginMethod === 'otp' && styles.activeToggleText]}>
                                    Mobile OTP
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* Demo Credentials Hint */}
                        <View style={styles.demoHint}>
                            <Icon name="information" size={14} color="#667eea" />
                            <Text style={styles.demoHintText}>
                                Demo: Student ID: STU123 | Password: student123
                            </Text>
                        </View>
                        <View style={styles.demoHintParent}>
                            <Icon name="information" size={14} color="#667eea" />
                            <Text style={styles.demoHintText}>
                                Parent: ID: PAR456 | Password: parent123
                            </Text>
                        </View>

                        {/* {loginMethod === 'id' ? (
                            <> */}
                        <TextInput
                            label={selectedRole === 'student' ? "Student ID" : "Parent ID / Phone"}
                            value={studentId}
                            onChangeText={setStudentId}
                            mode="outlined"
                            style={styles.input}
                            left={<TextInput.Icon icon={selectedRole === 'student' ? "account" : "phone"} />}
                            theme={{ colors: { primary: '#667eea' } }}
                            placeholder={selectedRole === 'student' ? "Enter Student ID" : "Enter Parent ID"}
                        />
                        <TextInput
                            label="Password"
                            value={password}
                            onChangeText={setPassword}
                            mode="outlined"
                            secureTextEntry={!showPassword}
                            style={styles.input}
                            left={<TextInput.Icon icon="lock" />}
                            right={
                                <TextInput.Icon
                                    icon={showPassword ? 'eye-off' : 'eye'}
                                    onPress={() => setShowPassword(!showPassword)}
                                />
                            }
                            theme={{ colors: { primary: '#667eea' } }}
                        />

                        <View style={styles.optionsRow}>
                            <TouchableOpacity
                                style={styles.rememberMe}
                                onPress={() => setRememberMe(!rememberMe)}
                            >
                                <Icon
                                    name={rememberMe ? 'checkbox-marked' : 'checkbox-blank-outline'}
                                    size={20}
                                    color="#667eea"
                                />
                                <Text style={styles.rememberMeText}>Remember Me</Text>
                            </TouchableOpacity>
                            {/* <TouchableOpacity>
                                        <Text style={styles.forgotPassword}>Forgot Password?</Text>
                                    </TouchableOpacity> */}
                        </View>

                        <Button
                            mode="contained"
                            onPress={handleLogin}
                            loading={loading}
                            disabled={loading}
                            style={styles.loginButton}
                            labelStyle={styles.loginButtonLabel}
                            buttonColor="#667eea"
                        >
                            Login as {selectedRole === 'student' ? 'Student' : 'Parent'}
                        </Button>
                        {/* </>
                        ) : (
                           
                        )} */}


                    </Animated.View>

                    {/* Sign Up Link */}
                    
                </ScrollView>
            </KeyboardAvoidingView>

            {/* Error Snackbar */}
            <Snackbar
                visible={showError}
                onDismiss={() => setShowError(false)}
                duration={3000}
                style={styles.errorSnackbar}
                wrapperStyle={styles.errorWrapper}
            >
                <View style={styles.errorContent}>
                    <Icon name="alert-circle" size={20} color="#fff" />
                    <Text style={styles.errorText}>{error}</Text>
                </View>
            </Snackbar>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    gradient: {
        flex: 1,
    },
    container: {
        flex: 1,
    },
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 20,
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
        paddingBottom: 30,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 30,
    },
    logoCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.8)',
    },
    roleContainer: {
        marginBottom: 20,
    },
    roleTitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        marginBottom: 12,
        textAlign: 'center',
    },
    roleButtons: {
        flexDirection: 'row',
        gap: 16,
    },
    roleButton: {
        flex: 1,
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 3,
    },
    roleGradient: {
        alignItems: 'center',
        padding: 16,
        gap: 8,
    },
    roleText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#667eea',
    },
    activeRoleText: {
        color: '#fff',
    },
    activeRoleButton: {
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    loginCard: {
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    methodToggle: {
        flexDirection: 'row',
        marginBottom: 24,
        backgroundColor: '#f5f5f5',
        borderRadius: 12,
        padding: 4,
    },
    toggleBtn: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 8,
    },
    activeToggle: {
        backgroundColor: '#667eea',
    },
    toggleText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#666',
    },
    activeToggleText: {
        color: '#fff',
    },
    demoHint: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#e0e7ff',
        padding: 8,
        borderRadius: 8,
        marginBottom: 8,
        gap: 6,
    },
    demoHintParent: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#e0e7ff',
        padding: 8,
        borderRadius: 8,
        marginBottom: 20,
        gap: 6,
    },
    demoHintText: {
        fontSize: 11,
        color: '#667eea',
        flex: 1,
    },
    input: {
        marginBottom: 16,
        backgroundColor: '#fff',
    },
    optionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    rememberMe: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    rememberMeText: {
        fontSize: 13,
        color: '#666',
    },
    forgotPassword: {
        fontSize: 13,
        color: '#667eea',
        fontWeight: '500',
    },
    loginButton: {
        borderRadius: 12,
        marginBottom: 24,
    },
    loginButtonLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        paddingVertical: 4,
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#e0e0e0',
    },
    dividerText: {
        marginHorizontal: 16,
        color: '#999',
        fontSize: 12,
    },
    socialLogin: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
    },
    socialBtn: {
        width: 52,
        height: 52,
        borderRadius: 26,
        overflow: 'hidden',
        elevation: 2,
    },
    socialGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    signupContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
    },
    signupText: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
    },
    signupLink: {
        fontSize: 14,
        color: '#fff',
        fontWeight: 'bold',
    },
    errorSnackbar: {
        backgroundColor: '#ef4444',
        borderRadius: 12,
    },
    errorWrapper: {
        bottom: 20,
    },
    errorContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    errorText: {
        color: '#fff',
        fontSize: 14,
        flex: 1,
    },
});

export default LoginScreen;