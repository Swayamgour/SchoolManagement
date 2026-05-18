// src/navigation/AppNavigator.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import StudentDashboard from '../screens/student/StudentDashboard';
import AttendanceScreen from '../screens/student/AttendanceScreen';
import AssignmentsScreen from '../screens/student/AssignmentsScreen';
import ResultsScreen from '../screens/student/ResultsScreen';
import DigitalIDCard from '../screens/student/DigitalIDCard';
import NotificationsScreen from '../screens/student/NotificationsScreen';
import ProfileScreen from '../screens/student/ProfileScreen';

import ParentDashboard from '../screens/parent/ParentDashboard';
import ChildProgress from '../screens/parent/ChildProgress';
import CommunicationScreen from '../screens/parent/CommunicationScreen';
import ProgressScreen from '../screens/student/ProgressScreen';
import ParentNotifications from '../screens/parent/ParentNotifications';
import ParentPerformanceTracking from '../screens/parent/ParentPerformanceTracking';
import ParentAttendanceAlerts from '../screens/parent/ParentAttendanceAlerts';
import ParentProfileScreen from '../screens/parent/ParentProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const StudentStack = ({ onLogout }: any) => {
  return (
    <Stack.Navigator>
      {/* <Stack.Screen
        name="StudentDashboard"
        component={StudentDashboard}
        options={{ headerShown: false }}
      /> */}

      <Stack.Screen
        name="StudentDashboard"
        options={{ headerShown: false }}
      >
        {(props) => (
          <StudentDashboard
            {...props}
            onLogout={onLogout}
          />
        )}
      </Stack.Screen>
      <Stack.Screen
        name="Attendance"
        component={AttendanceScreen}
        options={{ title: 'Attendance', headerStyle: { elevation: 0 } }}
      />
      <Stack.Screen
        name="Assignments"
        component={AssignmentsScreen}
        options={{ title: 'Assignments', headerStyle: { elevation: 0 } }}
      />
      <Stack.Screen
        name="Results"
        component={ResultsScreen}
        options={{ title: 'Results', headerStyle: { elevation: 0 } }}
      />

      <Stack.Screen
        name="DigitalID"
        options={{ headerShown: false }}
      >
        {(props) => (
          <DigitalIDCard
            {...props}
            onLogout={onLogout}
          />
        )}
      </Stack.Screen>
      <Stack.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{ title: 'Notifications', headerStyle: { elevation: 0 } }}
      />
      <Stack.Screen
        name="Profile"
        component={DigitalIDCard}
        // options={{ title: 'Profile', headerStyle: { elevation: 0 } }}
        options={{ headerShown: false }}

      />
    </Stack.Navigator>
  );
};

const ParentStack = ({ onLogout }: any) => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ParentDashboard"
        component={ParentDashboard}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ChildProgress"
        component={ChildProgress}
        options={{ title: 'Child Progress', headerStyle: { elevation: 0 } }}
      />
      <Stack.Screen
        name="Communication"
        component={CommunicationScreen}
        options={{ title: 'Communication', headerStyle: { elevation: 0 } }}
      />
      <Stack.Screen
        name="PNotification"
        component={ParentNotifications}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="ParentPerformanceTracking"
        component={ParentPerformanceTracking}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="PProfile"
        options={{ headerShown: false }}
      >
        {(props) => (
          <ParentProfileScreen
            {...props}
            onLogout={onLogout}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

const AppNavigator = ({ role, onLogout }: any) => {

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Attendance') {
            iconName = focused ? 'calendar-check' : 'calendar-check-outline';
          } else if (route.name === 'Assignments') {
            iconName = focused ? 'book-open' : 'book-open-outline';
          } else if (route.name === 'Progress' || route.name === 'Performance') {
            iconName = focused ? 'chart-line' : 'chart-line';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'account' : 'account-outline';
          }
          else if (route.name === 'Notification') {
            iconName = focused ? 'bell' : 'bell-outline';
          }
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#667eea',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { height: 60, paddingBottom: 10, paddingTop: 5 },
        headerShown: false,
      })}
    >
      {role === 'student' ? (
        <>
          <Tab.Screen name="Home">
            {(props): any => (
              <StudentStack
                {...props}
                onLogout={onLogout}
              />
            )}
          </Tab.Screen>
          <Tab.Screen name="Attendance" component={AttendanceScreen} />
          <Tab.Screen name="Assignments" component={AssignmentsScreen} />
          <Tab.Screen name="Progress" component={ProgressScreen} />
          {/* <Tab.Screen name="Profile" component={DigitalIDCard} /> */}

          <Tab.Screen name="Profile">
            {(props) => (
              <DigitalIDCard
                {...props}
                onLogout={onLogout}
              />
            )}
          </Tab.Screen>
        </>
      ) : (
        <>
          {/* <Tab.Screen name="Home" component={ParentStack} /> */}
          <Tab.Screen name="Home">
            {(props) => (
              <ParentStack
                {...props}
                onLogout={onLogout}
              />
            )}
          </Tab.Screen>
          <Tab.Screen name="Attendance" component={ParentAttendanceAlerts} />
          <Tab.Screen name="Performance" component={ParentPerformanceTracking} />
          <Tab.Screen name="Notification" component={ParentNotifications} />

        </>
      )}
    </Tab.Navigator>
  );
};

export default AppNavigator;