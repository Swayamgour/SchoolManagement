// src/screens/auth/LoginScreen.tsx
import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Image,
} from 'react-native';
import { TextInput, Button, Snackbar } from 'react-native-paper'
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const LoginScreen = ({ navigation, onLogin }: any) => {
    const [studentId, setStudentId] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loginMethod, setLoginMethod] = useState('id'); // 'id' or 'otp'
    const [role, setRole] = useState('student'); // 'id' or 'otp'

    const [isMounted, setIsMounted] = useState(true);

    useEffect(() => {
        setIsMounted(true);
        return () => setIsMounted(false);
    }, []);

    // const handleLogin = async () => {/
    const handleLogin = async () => {
        console.log('Login clicked, loading:', loading); // Add this

        if (loading) {
            console.log('Already loading, returning');
            return;
        }

        setLoading(true);

        setTimeout(() => {
            console.log('Timeout completed'); // Add this
            setLoading(false);
            onLogin(role);
        }, 1500);
    };
    // };



    const handleOTPLogin = async () => {
        navigation.navigate('OTPVerification');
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
                <ScrollView contentContainerStyle={styles.scrollContainer}>
                    <View style={styles.logoContainer}>
                        <View style={styles.logoCircle}>
                            <Icon name="school" size={60} color="#667eea" />
                        </View>
                        <Text style={styles.title}>School Connect</Text>
                        <Text style={styles.subtitle}>Your Learning Companion</Text>
                    </View>

                    <View style={styles.loginCard}>
                        <View style={styles.methodToggle}>
                            <TouchableOpacity
                                style={[styles.toggleBtn, role === 'student' && styles.activeToggle]}
                                onPress={() => setRole('student')}
                            >
                                <Text style={[styles.toggleText, role === 'student' && styles.activeToggleText]}>
                                    Student
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.toggleBtn, role === 'Parent' && styles.activeToggle]}
                                onPress={() => setRole('Parent')}
                            >
                                <Text style={[styles.toggleText, role === 'Parent' && styles.activeToggleText]}>
                                    Parent
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {loginMethod === 'id' ? (
                            <>
                                <TextInput
                                    label="Student ID"
                                    value={studentId}
                                    onChangeText={setStudentId}
                                    mode="outlined"
                                    style={styles.input}
                                    left={<TextInput.Icon icon="account" />}
                                    theme={{ colors: { primary: '#667eea' } }}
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
                                <TouchableOpacity style={styles.forgotPassword}>
                                    <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                                </TouchableOpacity>

                                <Button
                                    mode="contained"
                                    onPress={handleLogin}
                                    // loading={loading}
                                    // disabled={loading}
                                    style={styles.loginButton}
                                >
                                    {loading ? "Loading..."  : "Login"}
                                </Button>
                            </>
                        ) : (
                            <>
                                <TextInput
                                    label="Mobile Number"
                                    value={studentId}
                                    onChangeText={setStudentId}
                                    mode="outlined"
                                    keyboardType="phone-pad"
                                    style={styles.input}
                                    left={<TextInput.Icon icon="phone" />}
                                    theme={{ colors: { primary: '#667eea' } }}
                                />
                                <Button
                                    mode="contained"
                                    onPress={handleOTPLogin}
                                    style={styles.loginButton}
                                    labelStyle={styles.loginButtonLabel}
                                >
                                    Send OTP
                                </Button>
                            </>
                        )}

                        <View style={styles.divider}>
                            <View style={styles.dividerLine} />
                            <Text style={styles.dividerText}>Or</Text>
                            <View style={styles.dividerLine} />
                        </View>

                        <View style={styles.socialLogin}>
                            <TouchableOpacity style={styles.socialBtn}>
                                <Icon name="google" size={24} color="#DB4437" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.socialBtn}>
                                <Icon name="facebook" size={24} color="#4267B2" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.socialBtn}>
                                <Icon name="apple" size={24} color="#000" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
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
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    logoCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#fff',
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
    loginCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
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
    input: {
        marginBottom: 16,
        backgroundColor: '#fff',
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: 24,
    },
    forgotPasswordText: {
        color: '#667eea',
        fontSize: 14,
    },
    loginButton: {
        backgroundColor: '#667eea',
        paddingVertical: 8,
        borderRadius: 12,
    },
    loginButtonLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        paddingVertical: 4,
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 24,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#e0e0e0',
    },
    dividerText: {
        marginHorizontal: 16,
        color: '#999',
    },
    socialLogin: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
    },
    socialBtn: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default LoginScreen;