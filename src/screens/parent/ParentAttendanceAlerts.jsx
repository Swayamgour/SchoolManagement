// src/screens/parent/ParentAttendanceAlerts.tsx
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
} from 'react-native';
import { Card, ProgressBar, Badge } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Calendar } from 'react-native-calendars';
import moment from 'moment';

const { width } = Dimensions.get('window');

const ParentAttendanceAlerts = ({ navigation }) => {
    const [refreshing, setRefreshing] = useState(false);
    const [attendanceData, setAttendanceData] = useState({
        present: 142,
        absent: 8,
        late: 5,
        total: 155,
        percentage: 91.6,
    });
    const [alerts, setAlerts] = useState([]);
    const [selectedMonth, setSelectedMonth] = useState('2024-01');
    const [animatedValue] = useState(new Animated.Value(0));

    useEffect(() => {
        fetchData();
        animateStats();
    }, []);

    const animateStats = () => {
        Animated.spring(animatedValue, {
            toValue: 1,
            friction: 3,
            useNativeDriver: true,
        }).start();
    };

    const fetchData = async () => {
        // Simulate API call
        setTimeout(() => {
            const mockAlerts = [
                {
                    id: '1',
                    date: '2024-01-20',
                    subject: 'Mathematics',
                    status: 'absent',
                    message: 'Your child was marked absent in Mathematics class',
                    time: '09:30 AM',
                    resolved: false,
                },
                {
                    id: '2',
                    date: '2024-01-18',
                    subject: 'Physics',
                    status: 'late',
                    message: 'Your child arrived 15 minutes late to Physics class',
                    time: '10:15 AM',
                    resolved: false,
                },
                {
                    id: '3',
                    date: '2024-01-15',
                    subject: 'Chemistry',
                    status: 'absent',
                    message: 'Your child was marked absent in Chemistry lab',
                    time: '02:00 PM',
                    resolved: true,
                },
                {
                    id: '4',
                    date: '2024-01-10',
                    subject: 'English',
                    status: 'late',
                    message: 'Your child was late by 5 minutes to English class',
                    time: '08:20 AM',
                    resolved: true,
                },
            ];
            setAlerts(mockAlerts);
        }, 1000);
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchData();
        setRefreshing(false);
    };

    const markedDates = {
        '2024-01-20': {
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
        '2024-01-15': {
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
        '2024-01-10': {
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

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'absent': return '#ef4444';
            case 'late': return '#f59e0b';
            default: return '#10b981';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'absent': return 'account-alert';
            case 'late': return 'clock-alert';
            default: return 'check-circle';
        }
    };

    const scale = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0.95, 1],
    });

    return (
        <ScrollView
            style={styles.container}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#667eea" />}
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
                    <Icon name="calendar-alert" size={50} color="rgba(255,255,255,0.1)" style={styles.pattern1} />
                    <Icon name="bell-alert" size={30} color="rgba(255,255,255,0.1)" style={styles.pattern2} />
                </View>

                <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>Attendance Alerts</Text>
                    <Text style={styles.headerSubtitle}>Real-time attendance notifications</Text>
                </View>
            </LinearGradient>

            {/* Stats Cards */}
            <Animated.View style={[styles.statsContainer, { transform: [{ scale }] }]}>
                <TouchableOpacity style={styles.statCard} activeOpacity={0.9}>
                    <LinearGradient
                        colors={['#10b981', '#059669']}
                        style={styles.statGradient}
                    >
                        <Icon name="calendar-check" size={28} color="#fff" />
                        <Text style={styles.statNumber}>{attendanceData.present}</Text>
                        <Text style={styles.statLabel}>Present</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity style={styles.statCard} activeOpacity={0.9}>
                    <LinearGradient
                        colors={['#ef4444', '#dc2626']}
                        style={styles.statGradient}
                    >
                        <Icon name="calendar-remove" size={28} color="#fff" />
                        <Text style={styles.statNumber}>{attendanceData.absent}</Text>
                        <Text style={styles.statLabel}>Absent</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity style={styles.statCard} activeOpacity={0.9}>
                    <LinearGradient
                        colors={['#f59e0b', '#d97706']}
                        style={styles.statGradient}
                    >
                        <Icon name="clock-alert" size={28} color="#fff" />
                        <Text style={styles.statNumber}>{attendanceData.late}</Text>
                        <Text style={styles.statLabel}>Late</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </Animated.View>

            {/* Overall Attendance */}
            <Card style={styles.overallCard}>
                <LinearGradient
                    colors={['#fff', '#f8f9fa']}
                    style={styles.cardGradient}
                >
                    <Card.Title
                        title="Overall Attendance"
                        titleStyle={styles.cardTitle}
                        left={(props) => <Icon name="chart-pie" size={24} color="#667eea" />}
                        right={(props) => (
                            <Text style={styles.overallPercentage}>
                                {attendanceData.percentage}%
                            </Text>
                        )}
                    />
                    <Card.Content>
                        <View style={styles.progressContainer}>
                            <ProgressBar
                                progress={attendanceData.percentage / 100}
                                color="#667eea"
                                style={styles.progressBar}
                            />
                        </View>
                        <View style={styles.warningContainer}>
                            {attendanceData.percentage < 75 ? (
                                <View style={styles.warningBox}>
                                    <Icon name="alert-circle" size={20} color="#ef4444" />
                                    <Text style={styles.warningText}>
                                        Attendance is below 75%! Please ensure regular attendance.
                                    </Text>
                                </View>
                            ) : (
                                <View style={styles.goodBox}>
                                    <Icon name="check-circle" size={20} color="#10b981" />
                                    <Text style={styles.goodText}>
                                        Good attendance! Keep it up!
                                    </Text>
                                </View>
                            )}
                        </View>
                    </Card.Content>
                </LinearGradient>
            </Card>

            {/* Calendar View */}
            <Card style={styles.calendarCard}>
                <LinearGradient
                    colors={['#fff', '#f8f9fa']}
                    style={styles.cardGradient}
                >
                    <Card.Title
                        title="Attendance Calendar"
                        titleStyle={styles.cardTitle}
                        left={(props) => <Icon name="calendar-month" size={24} color="#667eea" />}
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
                            }}
                        />
                        <View style={styles.calendarLegend}>
                            <View style={styles.legendItem}>
                                <View style={[styles.legendDot, { backgroundColor: '#ef4444' }]} />
                                <Text style={styles.legendText}>Absent</Text>
                            </View>
                            <View style={styles.legendItem}>
                                <View style={[styles.legendDot, { backgroundColor: '#f59e0b' }]} />
                                <Text style={styles.legendText}>Late</Text>
                            </View>
                            <View style={styles.legendItem}>
                                <View style={[styles.legendDot, { backgroundColor: '#10b981' }]} />
                                <Text style={styles.legendText}>Present</Text>
                            </View>
                        </View>
                    </Card.Content>
                </LinearGradient>
            </Card>

            {/* Recent Alerts */}
            <View style={styles.alertsSection}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Recent Alerts</Text>
                    <TouchableOpacity>
                        <Text style={styles.seeAllText}>View All</Text>
                    </TouchableOpacity>
                </View>

                {alerts.map((alert) => (
                    <Animated.View key={alert.id} style={[styles.alertCard, { transform: [{ scale }] }]}>
                        <TouchableOpacity activeOpacity={0.9}>
                            <LinearGradient
                                colors={!alert.resolved ? [getStatusColor(alert.status) + '15', getStatusColor(alert.status) + '05'] : ['#fff', '#f8f9fa']}
                                style={[styles.alertGradient, !alert.resolved && styles.unresolvedAlert]}
                            >
                                <View style={[styles.alertIcon, { backgroundColor: getStatusColor(alert.status) + '20' }]}>
                                    <Icon name={getStatusIcon(alert.status)} size={28} color={getStatusColor(alert.status)} />
                                </View>

                                <View style={styles.alertContent}>
                                    <View style={styles.alertHeader}>
                                        <Text style={styles.alertSubject}>{alert.subject}</Text>
                                        {!alert.resolved && <Badge style={styles.newBadge}>New</Badge>}
                                    </View>
                                    <Text style={styles.alertMessage}>{alert.message}</Text>
                                    <View style={styles.alertFooter}>
                                        <Text style={styles.alertDate}>{moment(alert.date).format('MMM DD, YYYY')}</Text>
                                        <Text style={styles.alertTime}>{alert.time}</Text>
                                    </View>
                                </View>

                                <Icon name="chevron-right" size={20} color="#ccc" />
                            </LinearGradient>
                        </TouchableOpacity>
                    </Animated.View>
                ))}
            </View>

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
                    <Text style={styles.tipText}>Set reminders for school timings</Text>
                </View>
                <View style={styles.tipItem}>
                    <Icon name="check-circle" size={16} color="#10b981" />
                    <Text style={styles.tipText}>Inform school in advance for planned absences</Text>
                </View>
                <View style={styles.tipItem}>
                    <Icon name="check-circle" size={16} color="#10b981" />
                    <Text style={styles.tipText}>Monitor attendance weekly to avoid issues</Text>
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
    headerContent: {
        marginTop: 10,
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
    statsContainer: {
        flexDirection: 'row',
        paddingHorizontal: 12,
        marginTop: -20,
        gap: 10,
    },
    statCard: {
        flex: 1,
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 4,
    },
    statGradient: {
        padding: 16,
        alignItems: 'center',
        gap: 6,
    },
    statNumber: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    statLabel: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.9)',
    },
    overallCard: {
        marginHorizontal: 16,
        marginBottom: 16,
        marginTop: 16,
        borderRadius: 20,
        overflow: 'hidden',
        elevation: 4,
    },
    cardGradient: {
        paddingVertical: 8,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    overallPercentage: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#667eea',
        marginRight: 16,
    },
    progressContainer: {
        marginVertical: 16,
    },
    progressBar: {
        height: 10,
        borderRadius: 5,
    },
    warningContainer: {
        marginTop: 12,
    },
    warningBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fee2e2',
        padding: 12,
        borderRadius: 10,
        gap: 10,
    },
    warningText: {
        flex: 1,
        fontSize: 12,
        color: '#ef4444',
    },
    goodBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#d1fae5',
        padding: 12,
        borderRadius: 10,
        gap: 10,
    },
    goodText: {
        flex: 1,
        fontSize: 12,
        color: '#10b981',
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
        justifyContent: 'center',
        gap: 20,
        marginTop: 16,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    legendDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    legendText: {
        fontSize: 11,
        color: '#666',
    },
    alertsSection: {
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
    alertCard: {
        marginBottom: 12,
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 0,
    },
    alertGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 12,
    },
    unresolvedAlert: {
        borderLeftWidth: 3,
        borderLeftColor: '#ef4444',
    },
    alertIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    alertContent: {
        flex: 1,
    },
    alertHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4,
    },
    alertSubject: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
    },
    newBadge: {
        backgroundColor: '#ef4444',
        fontSize: 10,
    },
    alertMessage: {
        fontSize: 13,
        color: '#666',
        marginBottom: 6,
    },
    alertFooter: {
        flexDirection: 'row',
        gap: 12,
    },
    alertDate: {
        fontSize: 11,
        color: '#999',
    },
    alertTime: {
        fontSize: 11,
        color: '#999',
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

export default ParentAttendanceAlerts;