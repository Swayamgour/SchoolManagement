// App.tsx
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ActivityIndicator, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import AppNavigator from './src/navigation/AppNavigator';
import LoginScreen from './src/auth/LoginScreen';

import { Provider } from 'react-redux';
import { store } from './src/redux/store';

const AppContent = () => {
  const [isLoading, setIsLoading] = useState(true); // 🔥 splash state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  // 🔐 Check token from storage
  const checkAuth = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const role = await AsyncStorage.getItem('role');

      if (token) {
        setIsAuthenticated(true);
        setUserRole(role);
      }
    } catch (e) {
      console.log('Auth Error:', e);
    } finally {
      setIsLoading(false);
    }
  };

  // 🔥 Splash Screen UI
  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#667eea',
        }}
      >
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <AppNavigator
          role={userRole}
          onLogout={async () => {
            await AsyncStorage.removeItem('token');
            await AsyncStorage.removeItem('role');

            setIsAuthenticated(false);
            setUserRole(null);
          }}
        />
      ) : (
        <LoginScreen
          onLogin={async (role: string) => {
            // 🔐 Save token + role
            await AsyncStorage.setItem('token', 'dummy-token');
            await AsyncStorage.setItem('role', role);

            setIsAuthenticated(true);
            setUserRole(role);
          }}
        />
      )}
    </NavigationContainer>
  );
};

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#667eea' }}>
        <PaperProvider>
          <Provider store={store}>
            
            <AppContent />
          </Provider>
        </PaperProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;