// src/screens/parent/ParentDashboard.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
  Animated,
  Image,
} from 'react-native';
import { Card, Avatar, ProgressBar, Badge, IconButton, Chip } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { LineChart, PieChart } from 'react-native-chart-kit';

const { width, height } = Dimensions.get('window');

const ParentDashboard = ({ navigation }: any) => {
  const [refreshing, setRefreshing] = useState(false);
  const [greeting, setGreeting] = useState('');
  const [animatedValue] = useState(new Animated.Value(0));
  const [childData, setChildData] = useState({
    id: 1,
    name: 'Rahul Sharma',
    class: 'Class 10 - A',
    rollNo: '25',
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    stats: {
      attendance: 92,
      averageGrade: 87,
      assignmentsCompleted: 24,
      totalAssignments: 28,
      rank: 5,
      totalStudents: 45,
      behavior: 'Excellent',
      performance: 'Above Average',
    },
    recentActivities: [
      { id: 1, title: 'Mathematics Assignment Submitted', time: '2 hours ago', icon: 'checkbox-marked-circle', color: '#10b981' },
      { id: 2, title: 'Physics Test Tomorrow', time: '5 hours ago', icon: 'clock-alert', color: '#f59e0b' },
      { id: 3, title: 'Attendance Marked Present', time: '1 day ago', icon: 'calendar-check', color: '#667eea' },
      { id: 4, title: 'Chemistry Practical Completed', time: '2 days ago', icon: 'flask', color: '#8b5cf6' },
    ],
    subjects: [
      { name: 'Mathematics', marks: 85, grade: 'A', attendance: 90, teacher: 'Mrs. Sharma', icon: 'calculator' },
      { name: 'Physics', marks: 78, grade: 'B+', attendance: 85, teacher: 'Mr. Kumar', icon: 'atom' },
      { name: 'Chemistry', marks: 82, grade: 'A-', attendance: 88, teacher: 'Mrs. Verma', icon: 'flask' },
      { name: 'English', marks: 92, grade: 'A+', attendance: 95, teacher: 'Ms. Singh', icon: 'book-open-variant' },
      { name: 'Computer Science', marks: 88, grade: 'A', attendance: 92, teacher: 'Mr. Patel', icon: 'laptop' },
    ],
    upcomingEvents: [
      { id: 1, title: 'Parent-Teacher Meeting', date: 'Feb 1, 2024', time: '10:00 AM', venue: 'School Auditorium', type: 'meeting' },
      { id: 2, title: 'Annual Sports Day', date: 'Feb 15, 2024', time: '9:00 AM', venue: 'School Ground', type: 'event' },
      { id: 3, title: 'Fee Payment Due', date: 'Jan 30, 2024', time: '11:59 PM', venue: 'Online', type: 'payment' },
    ],
    alerts: [
      { id: 1, message: 'Your child was marked absent on Jan 20, 2024', type: 'absent', date: '2024-01-20', severity: 'high' },
      { id: 2, message: 'Mathematics assignment submission deadline tomorrow', type: 'assignment', date: '2024-01-25', severity: 'medium' },
      { id: 3, message: 'Fee payment due in 5 days', type: 'payment', date: '2024-01-30', severity: 'low' },
    ],
    achievements: [
      { id: 1, title: 'Mathematics Olympiad Winner', year: '2023', icon: 'trophy' },
      { id: 2, title: 'Best in Computer Science', year: '2024', icon: 'medal' },
    ],
    attendanceTrend: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      data: [88, 92, 90, 94],
    },
  });

  useEffect(() => {
    getGreeting();
    animateStats();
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

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+': return '#10b981';
      case 'A': return '#667eea';
      case 'A-': return '#8b5cf6';
      case 'B+': return '#f59e0b';
      default: return '#ef4444';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'absent': return 'account-alert';
      case 'assignment': return 'book-alert';
      case 'payment': return 'cash-alert';
      default: return 'bell-alert';
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'absent': return '#ef4444';
      case 'assignment': return '#f59e0b';
      case 'payment': return '#8b5cf6';
      default: return '#667eea';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#667eea';
    }
  };

  const scale = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.95, 1],
  });

  const performanceData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [{ data: [82, 85, 88, childData.stats.averageGrade] }],
  };

  const attendanceData = {
    labels: childData.attendanceTrend.labels,
    datasets: [{ data: childData.attendanceTrend.data }],
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#667eea" colors={['#667eea']} />}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerPattern}>
          <Icon name="account-child" size={50} color="rgba(255,255,255,0.1)" style={styles.pattern1} />
          <Icon name="heart" size={30} color="rgba(255,255,255,0.1)" style={styles.pattern2} />
          <Icon name="school" size={40} color="rgba(255,255,255,0.1)" style={styles.pattern3} />
        </View>

        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>{greeting}, Parent! 👋</Text>
            <Text style={styles.headerTitle}>Parent Dashboard</Text>
            <Text style={styles.headerSubtitle}>Track your child's progress</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('PProfile')}>
            <Avatar.Image
              size={55}
              source={{ uri: 'https://randomuser.me/api/portraits/women/2.jpg' }}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Child Profile Card */}
      <Animated.View style={[styles.childProfileCard, { transform: [{ scale }] }]}>
        <LinearGradient
          colors={['#fff', '#f8f9fa']}
          style={styles.childProfileGradient}
        >
          <View style={styles.childProfileContent}>
            <Image source={{ uri: childData.avatar }} style={styles.childAvatarLarge} />
            <View style={styles.childInfo}>
              <Text style={styles.childName}>{childData.name}</Text>
              <View style={styles.childDetails}>
                <View style={styles.detailBadge}>
                  <Icon name="school" size={14} color="#667eea" />
                  <Text style={styles.detailText}>{childData.class}</Text>
                </View>
                <View style={styles.detailBadge}>
                  <Icon name="numeric" size={14} color="#667eea" />
                  <Text style={styles.detailText}>Roll No: {childData.rollNo}</Text>
                </View>
              </View>
              <View style={styles.performanceBadge}>
                <Icon name="star" size={14} color="#f59e0b" />
                <Text style={styles.performanceText}>{childData.stats.performance}</Text>
              </View>
            </View>
            {/* <TouchableOpacity style={styles.messageButton}>
              <LinearGradient
                colors={['#667eea', '#764ba2']}
                style={styles.messageGradient}
              >
                <Icon name="message" size={20} color="#fff" />
              </LinearGradient>
            </TouchableOpacity> */}
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Stats Cards */}
      <View style={styles.statsGrid}>
        <TouchableOpacity style={styles.statGridCard} activeOpacity={0.9}>
          <LinearGradient
            colors={['#10b98115', '#10b98105']}
            style={styles.statGridGradient}
          >
            <View style={[styles.statIconBg, { backgroundColor: '#10b98120' }]}>
              <Icon name="calendar-check" size={24} color="#10b981" />
            </View>
            <Text style={styles.statGridValue}>{childData.stats.attendance}%</Text>
            <Text style={styles.statGridLabel}>Attendance</Text>
            <ProgressBar progress={childData.stats.attendance / 100} color="#10b981" style={styles.statGridProgress} />
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.statGridCard} activeOpacity={0.9}>
          <LinearGradient
            colors={['#667eea15', '#667eea05']}
            style={styles.statGridGradient}
          >
            <View style={[styles.statIconBg, { backgroundColor: '#667eea20' }]}>
              <Icon name="chart-line" size={24} color="#667eea" />
            </View>
            <Text style={styles.statGridValue}>{childData.stats.averageGrade}%</Text>
            <Text style={styles.statGridLabel}>Average Grade</Text>
            <View style={styles.trendBadge}>
              <Icon name="trending-up" size={12} color="#10b981" />
              <Text style={styles.trendText}>+5%</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.statGridCard} activeOpacity={0.9}>
          <LinearGradient
            colors={['#f59e0b15', '#f59e0b05']}
            style={styles.statGridGradient}
          >
            <View style={[styles.statIconBg, { backgroundColor: '#f59e0b20' }]}>
              <Icon name="book-open" size={24} color="#f59e0b" />
            </View>
            <Text style={styles.statGridValue}>{childData.stats.assignmentsCompleted}/{childData.stats.totalAssignments}</Text>
            <Text style={styles.statGridLabel}>Assignments</Text>
            <Text style={styles.statSubtext}>Completed</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.statGridCard} activeOpacity={0.9}>
          <LinearGradient
            colors={['#8b5cf615', '#8b5cf605']}
            style={styles.statGridGradient}
          >
            <View style={[styles.statIconBg, { backgroundColor: '#8b5cf620' }]}>
              <Icon name="trophy" size={24} color="#8b5cf6" />
            </View>
            <Text style={styles.statGridValue}>#{childData.stats.rank}</Text>
            <Text style={styles.statGridLabel}>Class Rank</Text>
            <Text style={styles.statSubtext}>out of {childData.stats.totalStudents}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Performance Chart */}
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
              <TouchableOpacity onPress={() => navigation.navigate('ChildProgress')}>
                <Text style={styles.detailText}>Details</Text>
              </TouchableOpacity>
            )}
          />
          <Card.Content>
            <LineChart
              data={performanceData}
              width={width - 64}
              height={200}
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
          </Card.Content>
        </LinearGradient>
      </Card>

      {/* Attendance Trend Chart */}
      <Card style={styles.chartCard}>
        <LinearGradient
          colors={['#fff', '#f8f9fa']}
          style={styles.chartGradient}
        >
          <Card.Title
            title="Attendance Trend"
            titleStyle={styles.cardTitle}
            left={(props) => <View style={styles.chartIcon}><Icon name="calendar-check" size={22} color="#10b981" /></View>}
          />
          <Card.Content>
            <LineChart
              data={attendanceData}
              width={width - 64}
              height={200}
              chartConfig={{
                backgroundColor: '#fff',
                backgroundGradientFrom: '#fff',
                backgroundGradientTo: '#fff',
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                style: { borderRadius: 16 },
                propsForDots: { r: '6', strokeWidth: '2', stroke: '#fff', fill: '#10b981' },
                fillShadowGradient: '#10b981',
                fillShadowGradientOpacity: 0.1,
              }}
              bezier
              style={styles.chart}
              formatYLabel={(value) => `${value}%`}
            />
          </Card.Content>
        </LinearGradient>
      </Card>

      {/* Subject-wise Performance */}
      <View style={styles.subjectsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Subject-wise Performance</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>View All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.subjectsScroll}>
          {childData.subjects.map((subject, index) => (
            <TouchableOpacity key={index} style={styles.subjectCard}>
              <LinearGradient
                colors={[getGradeColor(subject.grade) + '15', getGradeColor(subject.grade) + '05']}
                style={styles.subjectGradient}
              >
                <View style={[styles.subjectIconCircle, { backgroundColor: getGradeColor(subject.grade) + '20' }]}>
                  <Icon name={subject.icon} size={28} color={getGradeColor(subject.grade)} />
                </View>
                <Text style={styles.subjectName}>{subject.name}</Text>
                <Text style={[styles.subjectMarks, { color: getGradeColor(subject.grade) }]}>
                  {subject.marks}%
                </Text>
                <Badge style={[styles.subjectGradeBadge, { backgroundColor: getGradeColor(subject.grade) }]}>
                  {subject.grade}
                </Badge>
                <View style={styles.subjectAttendance}>
                  <Icon name="calendar-check" size={12} color="#999" />
                  <Text style={styles.subjectAttendanceText}>Att: {subject.attendance}%</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Alerts Section */}
      {childData.alerts.length > 0 && (
        <View style={styles.alertsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>⚠️ Important Alerts</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Mark as Read</Text>
            </TouchableOpacity>
          </View>
          {childData.alerts.map((alert) => (
            <TouchableOpacity key={alert.id} style={styles.alertCard}>
              <LinearGradient
                colors={[getAlertColor(alert.type) + '15', getAlertColor(alert.type) + '05']}
                style={styles.alertGradient}
              >
                <View style={[styles.alertIcon, { backgroundColor: getAlertColor(alert.type) + '20' }]}>
                  <Icon name={getAlertIcon(alert.type)} size={24} color={getAlertColor(alert.type)} />
                </View>
                <View style={styles.alertContent}>
                  <Text style={styles.alertMessage}>{alert.message}</Text>
                  <Text style={styles.alertDate}>{alert.date}</Text>
                </View>
                <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(alert.severity) }]}>
                  <Text style={styles.severityText}>{alert.severity}</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Upcoming Events */}
      <View style={styles.eventsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>📅 Upcoming Events</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>View Calendar</Text>
          </TouchableOpacity>
        </View>
        {childData.upcomingEvents.map((event) => (
          <TouchableOpacity key={event.id} style={styles.eventCard}>
            <LinearGradient
              colors={['#fff', '#f8f9fa']}
              style={styles.eventGradient}
            >
              <View style={styles.eventDate}>
                <Text style={styles.eventDay}>{event.date.split(' ')[1]}</Text>
                <Text style={styles.eventMonth}>{event.date.split(' ')[0]}</Text>
              </View>
              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventTime}>{event.time}</Text>
                <Text style={styles.eventVenue}>
                  <Icon name="map-marker" size={10} color="#999" /> {event.venue}
                </Text>
              </View>
              <Icon name="chevron-right" size={20} color="#ccc" />
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>

      {/* Achievements */}
      {childData.achievements.length > 0 && (
        <View style={styles.achievementsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🏆 Achievements</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {childData.achievements.map((achievement) => (
              <Card key={achievement.id} style={styles.achievementCard}>
                <LinearGradient
                  colors={['#fef3c7', '#fde68a']}
                  style={styles.achievementGradient}
                >
                  <Icon name={achievement.icon} size={40} color="#f59e0b" />
                  <Text style={styles.achievementTitle}>{achievement.title}</Text>
                  <Text style={styles.achievementYear}>{achievement.year}</Text>
                </LinearGradient>
              </Card>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Recent Activities */}
      <Card style={styles.activitiesCard}>
        <LinearGradient
          colors={['#fff', '#f8f9fa']}
          style={styles.activitiesGradient}
        >
          <Card.Title
            title="Recent Activities"
            titleStyle={styles.cardTitle}
            left={(props) => <View style={styles.cardIcon}><Icon name="bell-ring" size={22} color="#667eea" /></View>}
            right={(props) => (
              <TouchableOpacity onPress={() => navigation.navigate('Notifications')}>
                <Text style={styles.detailText}>View All</Text>
              </TouchableOpacity>
            )}
          />
          <Card.Content>
            {childData.recentActivities.map((activity) => (
              <View key={activity.id} style={styles.activityItem}>
                <View style={[styles.activityIconNew, { backgroundColor: activity.color + '15' }]}>
                  <Icon name={activity.icon} size={20} color={activity.color} />
                </View>
                <View style={styles.activityContent}>
                  <Text style={styles.activityTitle}>{activity.title}</Text>
                  <Text style={styles.activityTime}>{activity.time}</Text>
                </View>
                <Icon name="chevron-right" size={20} color="#ccc" />
              </View>
            ))}
          </Card.Content>
        </LinearGradient>
      </Card>



      {/* Motivational Quote */}
      <LinearGradient
        colors={['#667eea10', '#764ba210']}
        style={styles.quoteCard}
      >
        <Icon name="format-quote-open" size={24} color="#667eea" />
        <Text style={styles.quoteText}>
          "The function of education is to teach one to think intensively and to think critically. Intelligence plus character - that is the goal of true education."
        </Text>
        <Text style={styles.quoteAuthor}>- Martin Luther King Jr.</Text>
      </LinearGradient>
    </ScrollView>
  );
};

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
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  avatar: {
    borderWidth: 2,
    borderColor: '#fff',
  },
  childProfileCard: {
    marginHorizontal: 16,
    marginTop: -20,
    marginBottom: 16,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 4,
  },
  childProfileGradient: {
    padding: 16,
  },
  childProfileContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  childAvatarLarge: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: '#667eea',
  },
  childInfo: {
    flex: 1,
    marginLeft: 15,
  },
  childName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  childDetails: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
  },
  detailBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#f0e6ff',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  detailText: {
    fontSize: 11,
    color: '#667eea',
  },
  performanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#fef3c7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 6,
    alignSelf: 'flex-start',
  },
  performanceText: {
    fontSize: 11,
    color: '#f59e0b',
    fontWeight: '500',
  },
  messageButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  messageGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    gap: 12,
    marginBottom: 16,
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
    fontSize: 22,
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
  statSubtext: {
    fontSize: 10,
    color: '#999',
    marginTop: 4,
  },
  chartCard: {
    marginHorizontal: 16,
    marginBottom: 16,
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
    marginBottom: 16,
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
  },
  seeAllText: {
    fontSize: 12,
    color: '#667eea',
  },
  subjectsScroll: {
    flexDirection: 'row',
  },
  subjectCard: {
    width: 130,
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
    width: 55,
    height: 55,
    borderRadius: 27.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  subjectName: {
    fontSize: 13,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  },
  subjectMarks: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
  subjectGradeBadge: {
    marginTop: 4,
    paddingHorizontal: 8,
  },
  subjectAttendance: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  subjectAttendanceText: {
    fontSize: 10,
    color: '#999',
  },
  alertsSection: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  alertCard: {
    marginBottom: 10,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 0,
  },
  alertGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  alertIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertContent: {
    flex: 1,
  },
  alertMessage: {
    fontSize: 13,
    color: '#333',
  },
  alertDate: {
    fontSize: 10,
    color: '#999',
    marginTop: 2,
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  severityText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: 'bold',
  },
  eventsSection: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  eventCard: {
    marginBottom: 10,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 0,
  },
  eventGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  eventDate: {
    alignItems: 'center',
    backgroundColor: '#667eea15',
    padding: 10,
    borderRadius: 12,
    minWidth: 55,
  },
  eventDay: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#667eea',
  },
  eventMonth: {
    fontSize: 10,
    color: '#667eea',
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  eventTime: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  eventVenue: {
    fontSize: 10,
    color: '#999',
    marginTop: 2,
  },
  achievementsSection: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  achievementCard: {
    width: 150,
    marginRight: 12,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 0,
  },
  achievementGradient: {
    padding: 16,
    alignItems: 'center',
  },
  achievementTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#92400e',
    textAlign: 'center',
    marginTop: 8,
  },
  achievementYear: {
    fontSize: 10,
    color: '#b45309',
    marginTop: 4,
  },
  activitiesCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 0,
  },
  activitiesGradient: {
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
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  activityIconNew: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 13,
    fontWeight: '500',
    color: '#333',
  },
  activityTime: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  quickActions: {
    paddingHorizontal: 16,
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

export default ParentDashboard;