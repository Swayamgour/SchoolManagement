// src/screens/student/StudentDashboard.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Animated,
  Dimensions,
  Image,
} from 'react-native';
import { Card, Avatar, ProgressBar, Chip, Badge, IconButton } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { LineChart } from 'react-native-chart-kit';
import { BlurView } from '@react-native-community/blur';

const { width, height } = Dimensions.get('window');

const StudentDashboard = ({ navigation, onLogout }: any) => {
  const [refreshing, setRefreshing] = useState(false);
  const [greeting, setGreeting] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  const [stats, setStats] = useState({
    attendance: 92,
    assignments: 3,
    averageGrade: 89,
    upcomingTests: 2,
    totalAchievements: 8,
  });
  const [animatedValue] = useState(new Animated.Value(0));

  useEffect(() => {
    getGreeting();
    animateStats();
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  };

  const animateStats = () => {
    Animated.spring(animatedValue, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const recentActivities = [
    { id: 1, title: 'Math Assignment Submitted', time: '2 hours ago', icon: 'checkbox-marked-circle', color: '#10b981', status: 'success' },
    { id: 2, title: 'Physics Test Tomorrow', time: '5 hours ago', icon: 'clock-alert', color: '#f59e0b', status: 'warning' },
    { id: 3, title: 'Attendance Marked Present', time: '1 day ago', icon: 'calendar-check', color: '#667eea', status: 'info' },
    { id: 4, title: 'New Result Published', time: '2 days ago', icon: 'trophy', color: '#ef4444', status: 'success' },
  ];

  const upcomingEvents = [
    { id: 1, title: 'Mathematics Exam', date: 'Jan 25, 2024', daysLeft: 3, icon: 'calculator' },
    { id: 2, title: 'Science Project Submission', date: 'Jan 28, 2024', daysLeft: 6, icon: 'flask' },
    { id: 3, title: 'Parent-Teacher Meeting', date: 'Feb 1, 2024', daysLeft: 10, icon: 'account-group' },
  ];

  const subjectProgress = [
    { name: 'Mathematics', progress: 85, color: '#667eea', icon: 'calculator', teacher: 'Mrs. Sharma' },
    { name: 'Physics', progress: 78, color: '#10b981', icon: 'atom', teacher: 'Mr. Kumar' },
    { name: 'Chemistry', progress: 82, color: '#f59e0b', icon: 'flask', teacher: 'Mrs. Verma' },
    { name: 'English', progress: 92, color: '#ef4444', icon: 'book-open-variant', teacher: 'Ms. Singh' },
  ];

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  const performanceData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [{ data: [82, 85, 88, 92] }],
  };

  const scale = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.95, 1],
  });

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#667eea" colors={['#667eea']} />}
      showsVerticalScrollIndicator={false}
    >
      {/* Animated Header with Background Pattern */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerPattern}>
          <Icon name="star-four-points" size={50} color="rgba(255,255,255,0.1)" style={styles.pattern1} />
          <Icon name="circle" size={30} color="rgba(255,255,255,0.1)" style={styles.pattern2} />
          <Icon name="triangle" size={40} color="rgba(255,255,255,0.1)" style={styles.pattern3} />
        </View>

        <View style={styles.headerContent}>
          <View style={styles.greetingSection}>
            <Text style={styles.greeting}>{greeting}! 👋</Text>
            <Text style={styles.studentName}>Rahul Sharma</Text>
            <View style={styles.badgeContainer}>
              <View style={styles.classBadge}>
                <Icon name="school" size={14} color="#667eea" />
                <Text style={styles.classText}>Class 10 - A</Text>
              </View>
              <View style={styles.rollBadge}>
                <Icon name="numeric" size={14} color="#667eea" />
                <Text style={styles.rollText}>Roll No: 25</Text>
              </View>
            </View>
          </View>
         
        </View>

        {/* Quick Stats Row */}
        <View style={styles.quickStats}>
          <View style={styles.quickStatItem}>
            <Icon name="calendar-check" size={20} color="#fff" />
            <Text style={styles.quickStatValue}>{stats.attendance}%</Text>
            <Text style={styles.quickStatLabel}>Attendance</Text>
          </View>
          <View style={styles.quickStatDivider} />
          <View style={styles.quickStatItem}>
            <Icon name="book-open" size={20} color="#fff" />
            <Text style={styles.quickStatValue}>{stats.assignments}</Text>
            <Text style={styles.quickStatLabel}>Pending</Text>
          </View>
          <View style={styles.quickStatDivider} />
          <View style={styles.quickStatItem}>
            <Icon name="chart-line" size={20} color="#fff" />
            <Text style={styles.quickStatValue}>{stats.averageGrade}%</Text>
            <Text style={styles.quickStatLabel}>Average</Text>
          </View>
          <View style={styles.quickStatDivider} />
          <View style={styles.quickStatItem}>
            <Icon name="trophy" size={20} color="#fff" />
            <Text style={styles.quickStatValue}>{stats.totalAchievements}</Text>
            <Text style={styles.quickStatLabel}>Awards</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Welcome Message Card */}
      <Animated.View style={[styles.welcomeCard, { transform: [{ scale }] }]}>
        <LinearGradient
          colors={['#fff', '#f8f9fa']}
          style={styles.welcomeGradient}
        >
          <View style={styles.welcomeContent}>
            <View>
              <Text style={styles.welcomeTitle}>Keep up the great work! 🎯</Text>
              <Text style={styles.welcomeSubtitle}>You're doing better than 85% of students</Text>
            </View>
            <TouchableOpacity style={styles.celebrateButton}>
              <LinearGradient
                colors={['#f59e0b', '#f97316']}
                style={styles.celebrateGradient}
              >
                <Icon name="party-popper" size={20} color="#fff" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Stats Cards Grid */}
      <View style={styles.statsGrid}>
        <TouchableOpacity style={styles.statGridCard} onPress={() => navigation.navigate('Attendance')}>
          <LinearGradient
            colors={['#667eea15', '#667eea05']}
            style={styles.statGridGradient}
          >
            <View style={[styles.statIconBg, { backgroundColor: '#667eea20' }]}>
              <Icon name="calendar-check" size={24} color="#667eea" />
            </View>
            <Text style={styles.statGridValue}>{stats.attendance}%</Text>
            <Text style={styles.statGridLabel}>Attendance</Text>
            <ProgressBar progress={stats.attendance / 100} color="#667eea" style={styles.statGridProgress} />
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.statGridCard} onPress={() => navigation.navigate('Assignments')}>
          <LinearGradient
            colors={['#f59e0b15', '#f59e0b05']}
            style={styles.statGridGradient}
          >
            <View style={[styles.statIconBg, { backgroundColor: '#f59e0b20' }]}>
              <Icon name="book-open-page-variant" size={24} color="#f59e0b" />
            </View>
            <Text style={styles.statGridValue}>{stats.assignments}</Text>
            <Text style={styles.statGridLabel}>Pending Tasks</Text>
            <View style={styles.overdueBadge}>
              <Text style={styles.overdueText}>3 overdue</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.statGridCard} onPress={() => navigation.navigate('Results')}>
          <LinearGradient
            colors={['#10b98115', '#10b98105']}
            style={styles.statGridGradient}
          >
            <View style={[styles.statIconBg, { backgroundColor: '#10b98120' }]}>
              <Icon name="chart-line" size={24} color="#10b981" />
            </View>
            <Text style={styles.statGridValue}>{stats.averageGrade}%</Text>
            <Text style={styles.statGridLabel}>Average Grade</Text>
            <View style={styles.trendBadge}>
              <Icon name="trending-up" size={12} color="#10b981" />
              <Text style={styles.trendText}>+5%</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.statGridCard} onPress={() => navigation.navigate('Progress')}>
          <LinearGradient
            colors={['#8b5cf615', '#8b5cf605']}
            style={styles.statGridGradient}
          >
            <View style={[styles.statIconBg, { backgroundColor: '#8b5cf620' }]}>
              <Icon name="trophy" size={24} color="#8b5cf6" />
            </View>
            <Text style={styles.statGridValue}>#{stats.upcomingTests}</Text>
            <Text style={styles.statGridLabel}>Upcoming Tests</Text>
            <View style={styles.upcomingBadge}>
              <Text style={styles.upcomingText}>Next: Jan 25</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Performance Chart with Gradient */}
      <Card style={styles.chartCard}>
        <LinearGradient
          colors={['#fff', '#f8f9fa']}
          style={styles.chartGradient}
        >
          <Card.Title
            title="Performance Trend"
            titleStyle={styles.cardTitle}
            left={(props) => <View style={styles.chartIcon}><Icon name="chart-line" size={22} color="#667eea" /></View>}
            right={(props) => (
              <TouchableOpacity>
                <Text style={styles.detailText}>Details</Text>
              </TouchableOpacity>
            )}
          />
          <Card.Content>
            <LineChart
              data={performanceData}
              width={width - 64}
              height={220}
              chartConfig={{
                backgroundColor: '#fff',
                backgroundGradientFrom: '#fff',
                backgroundGradientTo: '#fff',
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(102, 126, 234, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                style: { borderRadius: 16 },
                propsForDots: { r: '6', strokeWidth: '2', stroke: '#fff', fill: '#667eea' },
                fillShadowGradient: '#667eea',
                fillShadowGradientOpacity: 0.1,
              }}
              bezier
              style={styles.chart}
              formatYLabel={(value) => `${value}%`}
            />
            <View style={chartStyles.legend}>
              <View style={chartStyles.legendItem}>
                <View style={[chartStyles.legendDot, { backgroundColor: '#667eea' }]} />
                <Text style={chartStyles.legendText}>Current Term</Text>
              </View>
              <View style={chartStyles.legendItem}>
                <View style={[chartStyles.legendDot, { backgroundColor: '#e0e0e0' }]} />
                <Text style={chartStyles.legendText}>Previous Term</Text>
              </View>
            </View>
          </Card.Content>
        </LinearGradient>
      </Card>

      {/* Subject Progress Section */}
      <View style={styles.subjectsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Subject Progress</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.subjectsScroll}>
          {subjectProgress.map((subject, index) => (
            <TouchableOpacity key={index} style={styles.subjectCard}>
              <LinearGradient
                colors={[subject.color + '15', subject.color + '05']}
                style={styles.subjectGradient}
              >
                <View style={[styles.subjectIconCircle, { backgroundColor: subject.color + '20' }]}>
                  <Icon name={subject.icon} size={28} color={subject.color} />
                </View>
                <Text style={styles.subjectName}>{subject.name}</Text>
                <Text style={styles.subjectTeacher}>{subject.teacher}</Text>
                <View style={styles.subjectProgressBar}>
                  <View style={[styles.subjectProgressFill, { width: `${subject.progress}%`, backgroundColor: subject.color }]} />
                </View>
                <Text style={[styles.subjectProgressText, { color: subject.color }]}>{subject.progress}%</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Upcoming Events & Activities Row */}
      <View style={styles.rowContainer}>
        {/* Upcoming Events */}
        <View style={[styles.section, styles.eventsSection]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>📅 Upcoming</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          {upcomingEvents.map((event) => (
            <TouchableOpacity key={event.id} style={styles.eventItem}>
              <LinearGradient
                colors={['#fff', '#f8f9fa']}
                style={styles.eventGradient}
              >
                <View style={styles.eventDate}>
                  <Text style={styles.eventDay}>{event.daysLeft}</Text>
                  <Text style={styles.eventMonth}>days</Text>
                </View>
                <View style={styles.eventInfo}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <Text style={styles.eventDateText}>{event.date}</Text>
                </View>
                <Icon name="chevron-right" size={20} color="#ccc" />
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Activities */}
        <View style={[styles.section, styles.activitiesSection]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🔄 Recent</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Notifications')}>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          {recentActivities.map((activity) => (
            <View key={activity.id} style={styles.activityItem}>
              <View style={[styles.activityIconNew, { backgroundColor: activity.color + '15' }]}>
                <Icon name={activity.icon} size={20} color={activity.color} />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>{activity.title}</Text>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
              {activity.status === 'warning' && (
                <View style={styles.alertBadge}>
                  <Text style={styles.alertText}>!</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      </View>

      {/* Quick Actions with Modern Design */}
      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>⚡ Quick Actions</Text>
        <View style={styles.actionGrid}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Attendance')}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={styles.actionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.actionIconBg}>
                <Icon name="calendar-check" size={28} color="#fff" />
              </View>
              <Text style={styles.actionText}>Attendance</Text>
              <Text style={styles.actionSubtext}>View records</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Assignments')}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={['#f59e0b', '#f97316']}
              style={styles.actionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.actionIconBg}>
                <Icon name="book-open" size={28} color="#fff" />
              </View>
              <Text style={styles.actionText}>Assignments</Text>
              <Text style={styles.actionSubtext}>3 pending</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Results')}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={['#10b981', '#059669']}
              style={styles.actionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.actionIconBg}>
                <Icon name="chart-line" size={28} color="#fff" />
              </View>
              <Text style={styles.actionText}>Results</Text>
              <Text style={styles.actionSubtext}>View grades</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('DigitalID')}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={['#ef4444', '#dc2626']}
              style={styles.actionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.actionIconBg}>
                <Icon name="card-account-details" size={28} color="#fff" />
              </View>
              <Text style={styles.actionText}>ID Card</Text>
              <Text style={styles.actionSubtext}>Digital pass</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      {/* Motivational Quote */}
      <LinearGradient
        colors={['#667eea10', '#764ba210']}
        style={styles.quoteCard}
      >
        <Icon name="format-quote-open" size={24} color="#667eea" />
        <Text style={styles.quoteText}>
          "The future belongs to those who believe in the beauty of their dreams."
        </Text>
        <Text style={styles.quoteAuthor}>- Eleanor Roosevelt</Text>
      </LinearGradient>
    </ScrollView>
  );
};

const chartStyles = StyleSheet.create({
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    gap: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendText: {
    fontSize: 11,
    color: '#666',
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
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
    marginBottom: 25,
  },
  greetingSection: {
    flex: 1,
  },
  greeting: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 4,
  },
  studentName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  badgeContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  classBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  classText: {
    fontSize: 11,
    color: '#fff',
  },
  rollBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  rollText: {
    fontSize: 11,
    color: '#fff',
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    borderWidth: 3,
    borderColor: '#fff',
  },
  avatarGlow: {
    position: 'absolute',
    top: -5,
    left: -5,
    right: -5,
    bottom: -5,
    borderRadius: 37.5,
    opacity: 0.3,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10b981',
    borderWidth: 2,
    borderColor: '#fff',
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20,
    padding: 12,
    marginTop: 10,
  },
  quickStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  quickStatValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4,
  },
  quickStatLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  quickStatDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  welcomeCard: {
    marginHorizontal: 16,
    marginTop: -20,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 5,
  },
  welcomeGradient: {
    padding: 16,
  },
  welcomeContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  welcomeSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  celebrateButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  celebrateGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    marginTop: 16,
    gap: 12,
  },
  statGridCard: {
    width: (width - 48) / 2,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 0,
  },
  statGridGradient: {
    padding: 16,
  },
  statIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statGridValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  statGridLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  statGridProgress: {
    height: 4,
    borderRadius: 2,
    marginTop: 8,
  },
  overdueBadge: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  overdueText: {
    fontSize: 10,
    color: '#ef4444',
  },
  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d1fae5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginTop: 6,
    gap: 2,
  },
  trendText: {
    fontSize: 10,
    color: '#10b981',
  },
  upcomingBadge: {
    backgroundColor: '#fef3c7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  upcomingText: {
    fontSize: 10,
    color: '#f59e0b',
  },
  chartCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 0,
  },
  chartGradient: {
    paddingVertical: 8,
  },
  chartIcon: {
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
  detailText: {
    color: '#667eea',
    fontSize: 12,
    marginRight: 16,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  subjectsSection: {
    marginTop: 30,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  seeAllText: {
    fontSize: 12,
    color: '#667eea',
  },
  subjectsScroll: {
    flexDirection: 'row',
  },
  subjectCard: {
    width: 140,
    marginRight: 12,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 0,
  },
  subjectGradient: {
    padding: 14,
    alignItems: 'center',
  },
  subjectIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  subjectName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  subjectTeacher: {
    fontSize: 10,
    color: '#999',
    marginTop: 2,
    marginBottom: 8,
  },
  subjectProgressBar: {
    width: '100%',
    height: 4,
    backgroundColor: '#f0f0f0',
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 8,
  },
  subjectProgressFill: {
    height: '100%',
    borderRadius: 2,
  },
  subjectProgressText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 6,
  },
  rowContainer: {
    flexDirection: 'column',
    paddingHorizontal: 16,
    // padding:4,
    gap: 12,
    marginTop: 16,
  },
  section: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 0,
    padding: 16,
  },
  eventsSection: {
    backgroundColor: '#fff',
  },
  activitiesSection: {
    backgroundColor: '#fff',
  },
  eventItem: {
    marginBottom: 8,
    borderRadius: 12,
    overflow: 'hidden',
  },
  eventGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  eventDate: {
    alignItems: 'center',
    backgroundColor: '#667eea15',
    padding: 8,
    borderRadius: 10,
    minWidth: 50,
  },
  eventDay: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#667eea',
  },
  eventMonth: {
    fontSize: 10,
    color: '#667eea',
  },
  eventInfo: {
    flex: 1,
    marginLeft: 10,
  },
  eventTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
  },
  eventDateText: {
    fontSize: 10,
    color: '#999',
    marginTop: 2,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  activityIconNew: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
  },
  activityTime: {
    fontSize: 10,
    color: '#999',
    marginTop: 2,
  },
  alertBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#ef4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#fff',
  },
  quickActions: {
    paddingHorizontal: 16,
    marginTop: 25,
    marginBottom: 20,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionButton: {
    width: (width - 44) / 2,
    height: 110,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 0,
  },
  actionGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  actionIconBg: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  actionSubtext: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
    marginTop: 2,
  },
  quoteCard: {
    marginHorizontal: 16,
    marginBottom: 30,
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
  },
  quoteText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 20,
  },
  quoteAuthor: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
    fontStyle: 'italic',
  },
});

export default StudentDashboard;