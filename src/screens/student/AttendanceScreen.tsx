// src/screens/student/AttendanceScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { Card, Badge, ProgressBar, IconButton } from 'react-native-paper';
import { Calendar } from 'react-native-calendars';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { LineChart } from 'react-native-chart-kit';

const { width, height } = Dimensions.get('window');

const AttendanceScreen = () => {
  const [selectedMonth, setSelectedMonth] = useState('2024-01');
  const [selectedView, setSelectedView] = useState('monthly'); // monthly, weekly, yearly
  const [animatedValue] = useState(new Animated.Value(0));
  const [attendanceData, setAttendanceData] = useState({
    present: 45,
    absent: 3,
    late: 2,
    total: 50,
    monthlyTrend: [92, 88, 95, 90, 85, 92, 88, 94, 90, 86, 92, 89],
  });

  useEffect(() => {
    animateStats();
  }, []);

  const animateStats = () => {
    Animated.spring(animatedValue, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const markedDates = {
    '2024-01-15': {
      selected: true,
      selectedColor: '#10b981',
      marked: true,
      customStyles: {
        container: {
          backgroundColor: '#10b981',
          borderRadius: 20,
        },
        text: {
          color: '#fff',
        },
      },
    },
    '2024-01-16': {
      selected: true,
      selectedColor: '#10b981',
      marked: true,
      customStyles: {
        container: {
          backgroundColor: '#10b981',
          borderRadius: 20,
        },
        text: {
          color: '#fff',
        },
      },
    },
    '2024-01-17': {
      selected: true,
      selectedColor: '#ef4444',
      marked: true,
      customStyles: {
        container: {
          backgroundColor: '#ef4444',
          borderRadius: 20,
        },
        text: {
          color: '#fff',
        },
      },
    },
    '2024-01-18': {
      selected: true,
      selectedColor: '#f59e0b',
      marked: true,
      customStyles: {
        container: {
          backgroundColor: '#f59e0b',
          borderRadius: 20,
        },
        text: {
          color: '#fff',
        },
      },
    },
    '2024-01-20': {
      selected: true,
      selectedColor: '#10b981',
      marked: true,
      customStyles: {
        container: {
          backgroundColor: '#10b981',
          borderRadius: 20,
        },
        text: {
          color: '#fff',
        },
      },
    },
    '2024-01-22': {
      selected: true,
      selectedColor: '#10b981',
      marked: true,
      customStyles: {
        container: {
          backgroundColor: '#10b981',
          borderRadius: 20,
        },
        text: {
          color: '#fff',
        },
      },
    },
    '2024-01-25': {
      selected: true,
      selectedColor: '#f59e0b',
      marked: true,
      customStyles: {
        container: {
          backgroundColor: '#f59e0b',
          borderRadius: 20,
        },
        text: {
          color: '#fff',
        },
      },
    },
  };

  const subjects = [
    { name: 'Mathematics', percentage: 90, status: 'excellent', icon: 'calculator', teacher: 'Mrs. Sharma', classes: 24, attended: 22 },
    { name: 'Physics', percentage: 85, status: 'good', icon: 'atom', teacher: 'Mr. Kumar', classes: 24, attended: 20 },
    { name: 'Chemistry', percentage: 78, status: 'average', icon: 'flask', teacher: 'Mrs. Verma', classes: 24, attended: 19 },
    { name: 'English', percentage: 92, status: 'excellent', icon: 'book-open-variant', teacher: 'Ms. Singh', classes: 20, attended: 18 },
    { name: 'Computer Science', percentage: 88, status: 'good', icon: 'laptop', teacher: 'Mr. Patel', classes: 20, attended: 18 },
  ];

  const monthlyData = {
    labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [{ data: [88, 92, 85, 90, 87, 94] }],
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return '#10b981';
      case 'good': return '#3b82f6';
      case 'average': return '#f59e0b';
      default: return '#ef4444';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'excellent': return 'star';
      case 'good': return 'thumb-up';
      case 'average': return 'alert';
      default: return 'close-circle';
    }
  };

  const getAttendanceMessage = () => {
    const percentage = ((attendanceData.present + attendanceData.late) / attendanceData.total * 100);
    if (percentage >= 90) return { message: 'Excellent! Keep it up! 🎉', color: '#10b981' };
    if (percentage >= 75) return { message: 'Good job! Aim for 90%+ 🌟', color: '#3b82f6' };
    if (percentage >= 60) return { message: 'Keep improving! Regular attendance helps 📚', color: '#f59e0b' };
    return { message: 'Need improvement! Don\'t miss classes ⚠️', color: '#ef4444' };
  };

  const scale = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.95, 1],
  });

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <View style={styles.headerPattern}>
          <Icon name="calendar-check" size={50} color="rgba(255,255,255,0.1)" style={styles.pattern1} />
          <Icon name="clock" size={30} color="rgba(255,255,255,0.1)" style={styles.pattern2} />
          <Icon name="school" size={40} color="rgba(255,255,255,0.1)" style={styles.pattern3} />
        </View>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Attendance</Text>
          <Text style={styles.headerSubtitle}>Track your daily presence</Text>
        </View>
      </LinearGradient>

      {/* View Selector */}
      <View style={styles.viewSelector}>
        <TouchableOpacity
          style={[styles.viewOption, selectedView === 'monthly' && styles.activeView]}
          onPress={() => setSelectedView('monthly')}
        >
          <Text style={[styles.viewText, selectedView === 'monthly' && styles.activeViewText]}>Monthly</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.viewOption, selectedView === 'weekly' && styles.activeView]}
          onPress={() => setSelectedView('weekly')}
        >
          <Text style={[styles.viewText, selectedView === 'weekly' && styles.activeViewText]}>Weekly</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.viewOption, selectedView === 'yearly' && styles.activeView]}
          onPress={() => setSelectedView('yearly')}
        >
          <Text style={[styles.viewText, selectedView === 'yearly' && styles.activeViewText]}>Yearly</Text>
        </TouchableOpacity>
      </View>

      {/* Summary Stats Cards */}
      <Animated.View style={[styles.summaryContainer, { transform: [{ scale }] }]}>
        <TouchableOpacity style={styles.statCard} activeOpacity={0.9}>
          <LinearGradient
            colors={['#10b981', '#059669']}
            style={styles.statGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.statIconBg}>
              <Icon name="calendar-check" size={28} color="#fff" />
            </View>
            <Text style={styles.statNumber}>{attendanceData.present}</Text>
            <Text style={styles.statLabel}>Present</Text>
            <View style={styles.statBadge}>
              <Text style={styles.statBadgeText}>+5%</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.statCard} activeOpacity={0.9}>
          <LinearGradient
            colors={['#ef4444', '#dc2626']}
            style={styles.statGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.statIconBg}>
              <Icon name="calendar-remove" size={28} color="#fff" />
            </View>
            <Text style={styles.statNumber}>{attendanceData.absent}</Text>
            <Text style={styles.statLabel}>Absent</Text>
            <View style={[styles.statBadge, styles.warningBadge]}>
              <Text style={styles.statBadgeText}>-2%</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.statCard} activeOpacity={0.9}>
          <LinearGradient
            colors={['#f59e0b', '#d97706']}
            style={styles.statGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.statIconBg}>
              <Icon name="clock-alert" size={28} color="#fff" />
            </View>
            <Text style={styles.statNumber}>{attendanceData.late}</Text>
            <Text style={styles.statLabel}>Late</Text>
            <View style={[styles.statBadge, styles.warningBadge]}>
              <Text style={styles.statBadgeText}>0%</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      {/* Overall Attendance Card */}
      <Card style={styles.overallCard}>
        <LinearGradient
          colors={['#fff', '#f8f9fa']}
          style={styles.cardGradient}
        >
          <Card.Title
            title="Overall Attendance"
            titleStyle={styles.cardTitle}
            left={(props) => (
              <View style={styles.cardIcon}>
                <Icon name="chart-pie" size={22} color="#667eea" />
              </View>
            )}
            right={(props) => (
              <View style={styles.overallPercentage}>
                <Text style={styles.overallPercentageText}>
                  {((attendanceData.present + attendanceData.late) / attendanceData.total * 100).toFixed(1)}%
                </Text>
              </View>
            )}
          />
          <Card.Content>
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${(attendanceData.present / attendanceData.total) * 100}%`, backgroundColor: '#10b981' }
                  ]}
                />
                <View
                  style={[
                    styles.progressFill,
                    { width: `${(attendanceData.late / attendanceData.total) * 100}%`, backgroundColor: '#f59e0b', left: `${(attendanceData.present / attendanceData.total) * 100}%` }
                  ]}
                />
                <View
                  style={[
                    styles.progressFill,
                    { width: `${(attendanceData.absent / attendanceData.total) * 100}%`, backgroundColor: '#ef4444', left: `${((attendanceData.present + attendanceData.late) / attendanceData.total) * 100}%` }
                  ]}
                />
              </View>
            </View>

            <View style={styles.legend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#10b981' }]} />
                <Text style={styles.legendText}>Present ({attendanceData.present})</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#f59e0b' }]} />
                <Text style={styles.legendText}>Late ({attendanceData.late})</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#ef4444' }]} />
                <Text style={styles.legendText}>Absent ({attendanceData.absent})</Text>
              </View>
            </View>

            <View style={styles.messageContainer}>
              <Icon name="information" size={16} color={getAttendanceMessage().color} />
              <Text style={[styles.messageText, { color: getAttendanceMessage().color }]}>
                {getAttendanceMessage().message}
              </Text>
            </View>
          </Card.Content>
        </LinearGradient>
      </Card>

      {/* Monthly Trend Chart */}
      <Card style={styles.trendCard}>
        <LinearGradient
          colors={['#fff', '#f8f9fa']}
          style={styles.cardGradient}
        >
          <Card.Title
            title="Attendance Trend"
            titleStyle={styles.cardTitle}
            left={(props) => (
              <View style={styles.cardIcon}>
                <Icon name="chart-line" size={22} color="#667eea" />
              </View>
            )}
            right={(props) => (
              <TouchableOpacity>
                <Text style={styles.detailText}>Monthly</Text>
              </TouchableOpacity>
            )}
          />
          <Card.Content>
            <LineChart
              data={monthlyData}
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
            <View style={styles.chartLegend}>
              <View style={styles.chartLegendItem}>
                <View style={[styles.chartLegendDot, { backgroundColor: '#667eea' }]} />
                <Text style={styles.chartLegendText}>Attendance %</Text>
              </View>
              <View style={styles.chartLegendItem}>
                <View style={[styles.chartLegendDot, { backgroundColor: '#10b981' }]} />
                <Text style={styles.chartLegendText}>Target 90%</Text>
              </View>
            </View>
          </Card.Content>
        </LinearGradient>
      </Card>

      {/* Subject-wise Attendance */}
      <View style={styles.subjectsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Subject-wise Attendance</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>View Details</Text>
          </TouchableOpacity>
        </View>

        {subjects.map((subject, index) => (
          <TouchableOpacity key={index} activeOpacity={0.9}>
            <Card style={styles.subjectCard}>
              <LinearGradient
                colors={['#fff', '#f8f9fa']}
                style={styles.subjectGradient}
              >
                <View style={styles.subjectHeader}>
                  <View style={styles.subjectInfo}>
                    <View style={[styles.subjectIcon, { backgroundColor: getStatusColor(subject.status) + '20' }]}>
                      <Icon name={subject.icon} size={24} color={getStatusColor(subject.status)} />
                    </View>
                    <View>
                      <Text style={styles.subjectName}>{subject.name}</Text>
                      <Text style={styles.subjectTeacher}>{subject.teacher}</Text>
                    </View>
                  </View>
                  <View style={styles.subjectStats}>
                    <Badge style={[styles.subjectBadge, { backgroundColor: getStatusColor(subject.status) }]}>
                      {subject.percentage}%
                    </Badge>
                    <Icon name={getStatusIcon(subject.status)} size={16} color={getStatusColor(subject.status)} />
                  </View>
                </View>

                <View style={styles.subjectProgressContainer}>
                  <View style={styles.subjectProgressBar}>
                    <View
                      style={[
                        styles.subjectProgressFill,
                        { width: `${subject.percentage}%`, backgroundColor: getStatusColor(subject.status) }
                      ]}
                    />
                  </View>
                </View>

                <View style={styles.subjectDetails}>
                  <View style={styles.subjectDetailItem}>
                    <Icon name="calendar-month" size={14} color="#999" />
                    <Text style={styles.subjectDetailText}>Total: {subject.classes} classes</Text>
                  </View>
                  <View style={styles.subjectDetailItem}>
                    <Icon name="check-circle" size={14} color="#10b981" />
                    <Text style={styles.subjectDetailText}>Attended: {subject.attended}</Text>
                  </View>
                </View>
              </LinearGradient>
            </Card>
          </TouchableOpacity>
        ))}
      </View>

      {/* Calendar Section */}
      <Card style={styles.calendarCard}>
        <LinearGradient
          colors={['#fff', '#f8f9fa']}
          style={styles.cardGradient}
        >
          <Card.Title
            title="Attendance Calendar"
            titleStyle={styles.cardTitle}
            left={(props) => (
              <View style={styles.cardIcon}>
                <Icon name="calendar-month" size={22} color="#667eea" />
              </View>
            )}
            right={(props) => (
              <View style={styles.calendarLegend}>
                <View style={styles.calendarLegendItem}>
                  <View style={[styles.calendarLegendDot, { backgroundColor: '#10b981' }]} />
                  <Text style={styles.calendarLegendText}>Present</Text>
                </View>
                <View style={styles.calendarLegendItem}>
                  <View style={[styles.calendarLegendDot, { backgroundColor: '#f59e0b' }]} />
                  <Text style={styles.calendarLegendText}>Late</Text>
                </View>
                <View style={styles.calendarLegendItem}>
                  <View style={[styles.calendarLegendDot, { backgroundColor: '#ef4444' }]} />
                  <Text style={styles.calendarLegendText}>Absent</Text>
                </View>
              </View>
            )}
          />
          <Card.Content>
            <Calendar
              markedDates={markedDates}
              onDayPress={(day) => console.log(day.dateString)}
              theme={{
                selectedDayBackgroundColor: '#667eea',
                todayTextColor: '#667eea',
                arrowColor: '#667eea',
                monthTextColor: '#333',
                textMonthFontWeight: 'bold',
                textDayFontSize: 14,
                textMonthFontSize: 16,
                textDayHeaderFontSize: 12,
                'stylesheet.calendar.header': {
                  week: {
                    marginTop: 5,
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                  },
                },
              }}
              markingType={'custom'}
            />

            <View style={styles.calendarStats}>
              <View style={styles.calendarStatItem}>
                <Text style={styles.calendarStatLabel}>This Month</Text>
                <Text style={styles.calendarStatValue}>92%</Text>
                <Text style={styles.calendarStatTrend}>↑ 5%</Text>
              </View>
              <View style={styles.calendarStatDivider} />
              <View style={styles.calendarStatItem}>
                <Text style={styles.calendarStatLabel}>Best Streak</Text>
                <Text style={styles.calendarStatValue}>15</Text>
                <Text style={styles.calendarStatTrend}>days</Text>
              </View>
              <View style={styles.calendarStatDivider} />
              <View style={styles.calendarStatItem}>
                <Text style={styles.calendarStatLabel}>Current Streak</Text>
                <Text style={styles.calendarStatValue}>8</Text>
                <Text style={styles.calendarStatTrend}>days</Text>
              </View>
            </View>
          </Card.Content>
        </LinearGradient>
      </Card>

      {/* Tips Section */}
      <LinearGradient
        colors={['#667eea10', '#764ba210']}
        style={styles.tipsCard}
      >
        <View style={styles.tipsHeader}>
          <Icon name="lightbulb" size={24} color="#f59e0b" />
          <Text style={styles.tipsTitle}>Attendance Tips</Text>
        </View>
        <View style={styles.tipItem}>
          <Icon name="check-circle" size={16} color="#10b981" />
          <Text style={styles.tipText}>Set reminders for class timings</Text>
        </View>
        <View style={styles.tipItem}>
          <Icon name="check-circle" size={16} color="#10b981" />
          <Text style={styles.tipText}>Inform teacher in advance if absent</Text>
        </View>
        <View style={styles.tipItem}>
          <Icon name="check-circle" size={16} color="#10b981" />
          <Text style={styles.tipText}>Maintain 75%+ for exam eligibility</Text>
        </View>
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
    marginTop: 10,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  viewSelector: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: -20,
    marginBottom: 16,
    borderRadius: 12,
    padding: 4,
    elevation: 4,
  },
  viewOption: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeView: {
    backgroundColor: '#667eea',
  },
  viewText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  activeViewText: {
    color: '#fff',
  },
  summaryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
  },
  statGradient: {
    padding: 14,
    alignItems: 'center',
  },
  statIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
  },
  statBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginTop: 6,
  },
  warningBadge: {
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  statBadgeText: {
    fontSize: 10,
    color: '#fff',
  },
  overallCard: {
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
  overallPercentage: {
    backgroundColor: '#667eea15',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 16,
  },
  overallPercentageText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#667eea',
  },
  progressContainer: {
    marginVertical: 16,
  },
  progressBar: {
    height: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 6,
    overflow: 'hidden',
    position: 'relative',
  },
  progressFill: {
    position: 'absolute',
    height: '100%',
    top: 0,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 12,
    flexWrap: 'wrap',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendColor: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 11,
    color: '#666',
  },
  messageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    padding: 10,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    gap: 8,
  },
  messageText: {
    fontSize: 12,
    fontWeight: '500',
  },
  trendCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 4,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  detailText: {
    color: '#667eea',
    fontSize: 12,
    marginRight: 16,
  },
  chartLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginTop: 8,
  },
  chartLegendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chartLegendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  chartLegendText: {
    fontSize: 11,
    color: '#666',
  },
  subjectsSection: {
    paddingHorizontal: 16,
    marginBottom: 16,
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
  subjectCard: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
  },
  subjectGradient: {
    padding: 16,
  },
  subjectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  subjectInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  subjectIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subjectName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  subjectTeacher: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  subjectStats: {
    alignItems: 'flex-end',
    gap: 4,
  },
  subjectBadge: {
    paddingHorizontal: 10,
    // paddingVertical: 1,
    borderRadius: 12,
  },
  subjectProgressContainer: {
    marginBottom: 12,
  },
  subjectProgressBar: {
    height: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  subjectProgressFill: {
    height: '100%',
    borderRadius: 4,
  },
  subjectDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  subjectDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  subjectDetailText: {
    fontSize: 11,
    color: '#999',
  },
  calendarCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 4,
  },
  calendarLegend: {
    flexDirection: 'row',
    marginRight: 16,
    gap: 12,
  },
  calendarLegendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  calendarLegendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  calendarLegendText: {
    fontSize: 10,
    color: '#666',
  },
  calendarStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  calendarStatItem: {
    alignItems: 'center',
  },
  calendarStatLabel: {
    fontSize: 11,
    color: '#999',
  },
  calendarStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4,
  },
  calendarStatTrend: {
    fontSize: 10,
    color: '#10b981',
    marginTop: 2,
  },
  calendarStatDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#f0f0f0',
  },
  tipsCard: {
    marginHorizontal: 16,
    marginBottom: 30,
    padding: 20,
    borderRadius: 20,
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  tipText: {
    fontSize: 13,
    color: '#666',
    flex: 1,
  },
});

export default AttendanceScreen;