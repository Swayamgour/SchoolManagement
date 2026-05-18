// src/screens/student/ProgressScreen.tsx
import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    ActivityIndicator,
} from 'react-native';
import { Card, Button,  Badge, Chip } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { LineChart, PieChart, BarChart } from 'react-native-chart-kit';
import { Calendar } from 'react-native-calendars';
import moment from 'moment';

const { width } = Dimensions.get('window');

const ProgressScreen = () => {
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [selectedExam, setSelectedExam] = useState('all');
    const [selectedSubject, setSelectedSubject] = useState('all');
    const [progressData, setProgressData] = useState<any>(null);


    useEffect(() => {
        fetchProgressData();
    }, []);

    const fetchProgressData = async () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            const mockData = {
                // Overall Statistics
                overall: {
                    averagePercentage: 85.6,
                    totalMarks: 2450,
                    obtainedMarks: 2097,
                    rank: 5,
                    totalStudents: 45,
                    grade: 'A',
                    attendance: 92,
                },

                // Subject-wise Performance
                subjects: [
                    {
                        id: 1,
                        name: 'Mathematics',
                        icon: 'calculator',
                        color: '#667eea',
                        marks: [85, 88, 92, 87, 90, 94],
                        average: 89.3,
                        grade: 'A',
                        rank: 3,
                        totalMarks: 600,
                        obtainedMarks: 536,
                        teacherFeedback: 'Excellent progress! Keep practicing.',
                        weakTopics: ['Trigonometry', 'Calculus'],
                        strongTopics: ['Algebra', 'Geometry'],
                    },
                    {
                        id: 2,
                        name: 'Physics',
                        icon: 'atom',
                        color: '#10b981',
                        marks: [78, 82, 85, 88, 86, 90],
                        average: 84.8,
                        grade: 'B+',
                        rank: 8,
                        totalMarks: 600,
                        obtainedMarks: 509,
                        teacherFeedback: 'Good improvement in numericals.',
                        weakTopics: ['Thermodynamics', 'Waves'],
                        strongTopics: ['Mechanics', 'Optics'],
                    },
                    {
                        id: 3,
                        name: 'Chemistry',
                        icon: 'flask',
                        color: '#f59e0b',
                        marks: [82, 85, 88, 84, 87, 89],
                        average: 85.8,
                        grade: 'A',
                        rank: 4,
                        totalMarks: 600,
                        obtainedMarks: 515,
                        teacherFeedback: 'Excellent in organic chemistry.',
                        weakTopics: ['Physical Chemistry'],
                        strongTopics: ['Organic Chemistry', 'Inorganic'],
                    },
                    {
                        id: 4,
                        name: 'English',
                        icon: 'book-open-variant',
                        color: '#ef4444',
                        marks: [88, 90, 92, 89, 91, 94],
                        average: 90.7,
                        grade: 'A+',
                        rank: 2,
                        totalMarks: 400,
                        obtainedMarks: 363,
                        teacherFeedback: 'Outstanding writing skills!',
                        weakTopics: ['Grammar'],
                        strongTopics: ['Literature', 'Writing'],
                    },
                    {
                        id: 5,
                        name: 'Computer Science',
                        icon: 'laptop',
                        color: '#8b5cf6',
                        marks: [92, 94, 96, 95, 98, 97],
                        average: 95.3,
                        grade: 'A+',
                        rank: 1,
                        totalMarks: 400,
                        obtainedMarks: 381,
                        teacherFeedback: 'Exceptional programming skills!',
                        weakTopics: ['Algorithms'],
                        strongTopics: ['Programming', 'Web Development'],
                    },
                ],

                // Exam History
                exams: [
                    { id: 1, name: 'Mid Term 1', date: '2024-06-15', percentage: 82, grade: 'B+' },
                    { id: 2, name: 'Mid Term 2', date: '2024-08-20', percentage: 85, grade: 'A' },
                    { id: 3, name: 'Pre Final', date: '2024-10-10', percentage: 88, grade: 'A' },
                    { id: 4, name: 'Final Exam', date: '2024-12-05', percentage: 91, grade: 'A+' },
                ],

                // Performance Trends
                trends: {
                    labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                    mathematics: [85, 88, 92, 87, 90, 94],
                    physics: [78, 82, 85, 88, 86, 90],
                    chemistry: [82, 85, 88, 84, 87, 89],
                    overall: [81.7, 85, 88.3, 86.3, 87.7, 91],
                },

                // Upcoming Exams
                upcomingExams: [
                    { id: 1, name: 'Weekly Test - Mathematics', date: '2024-01-25', subject: 'Mathematics', syllabus: 'Chapter 4-6' },
                    { id: 2, name: 'Practical Exam - Physics', date: '2024-01-28', subject: 'Physics', syllabus: 'Lab Experiments' },
                    { id: 3, name: 'Unit Test - Chemistry', date: '2024-02-01', subject: 'Chemistry', syllabus: 'Full Syllabus' },
                ],

                // Performance Insights
                insights: {
                    strengths: ['Problem Solving', 'Analytical Thinking', 'Programming'],
                    improvements: ['Time Management', 'Numerical Accuracy'],
                    recommendations: [
                        'Practice more numerical problems in Physics',
                        'Review organic chemistry reactions daily',
                        'Participate in math olympiad training',
                    ],
                },
            };
            setProgressData(mockData);
            setLoading(false);
        }, 1500);
    };

    const getGradeColor = (grade: any) => {
        switch (grade) {
            case 'A+': return '#10b981';
            case 'A': return '#667eea';
            case 'B+': return '#f59e0b';
            case 'B': return '#f97316';
            default: return '#ef4444';
        }
    };

    const getPerformanceLevel = (percentage: any) => {
        if (percentage >= 90) return { label: 'Excellent', color: '#10b981', icon: 'star' };
        if (percentage >= 75) return { label: 'Good', color: '#667eea', icon: 'thumb-up' };
        if (percentage >= 60) return { label: 'Average', color: '#f59e0b', icon: 'alert' };
        return { label: 'Needs Improvement', color: '#ef4444', icon: 'trending-down' };
    };

    const chartConfig = {
        backgroundGradientFrom: '#fff',
        backgroundGradientTo: '#fff',
        decimalPlaces: 0,
        color: (opacity = 1) => `rgba(102, 126, 234, ${opacity})`,
        labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        style: { borderRadius: 16 },
        propsForDots: { r: '6', strokeWidth: '2', stroke: '#667eea' },
    };

    const pieChartData = progressData?.subjects?.map(subject => ({
        name: subject.name,
        population: subject.average,
        color: subject.color,
        legendFontColor: '#333',
        legendFontSize: 12,
    }));

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#667eea" />
                <Text style={styles.loadingText}>Loading progress data...</Text>
            </View>
        );
    }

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
                <Text style={styles.headerTitle}>Academic Progress</Text>
                <Text style={styles.headerSubtitle}>Track your performance journey</Text>
            </LinearGradient>

            {/* Overall Performance Card */}
            <Card style={styles.overallCard}>
                <LinearGradient
                    colors={['#667eea20', '#764ba220']}
                    style={styles.overallGradient}
                >
                    <Card.Content>
                        <View style={styles.overallHeader}>
                            <Text style={styles.overallTitle}>Overall Performance</Text>
                            {/* <Badge style={[styles.gradeBadge, { backgroundColor: getGradeColor(progressData?.overall.grade) }]}>
                                Grade {progressData?.overall.grade}
                            </Badge> */}
                        </View>

                        <View style={styles.overallStats}>
                            <View style={styles.overallStat}>
                                <Text style={styles.overallStatValue}>{progressData?.overall.averagePercentage}%</Text>
                                <Text style={styles.overallStatLabel}>Average</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.overallStat}>
                                <Text style={styles.overallStatValue}>#{progressData?.overall.rank}</Text>
                                <Text style={styles.overallStatLabel}>Class Rank</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.overallStat}>
                                <Text style={styles.overallStatValue}>{progressData?.overall.attendance}%</Text>
                                <Text style={styles.overallStatLabel}>Attendance</Text>
                            </View>
                        </View>

                        <View style={styles.progressContainer}>
                            <View style={styles.progressHeader}>
                                <Text style={styles.progressLabel}>Overall Progress</Text>
                                <Text style={styles.progressPercent}>{progressData?.overall.averagePercentage}%</Text>
                            </View>
                            <View style={styles.progressBar}>
                                <View
                                    style={[
                                        styles.progressFill,
                                        { width: `${progressData?.overall.averagePercentage}%`, backgroundColor: '#667eea' }
                                    ]}
                                />
                            </View>
                        </View>
                    </Card.Content>
                </LinearGradient>
            </Card>

            {/* Subject-wise Performance Chart */}
            <Card style={styles.chartCard}>
                <Card.Title
                    title="Subject-wise Performance"
                    left={(props) => <Icon name="chart-pie" size={24} color="#667eea" />}
                />
                <Card.Content>
                    <PieChart
                        data={pieChartData}
                        width={width - 64}
                        height={200}
                        chartConfig={chartConfig}
                        accessor="population"
                        backgroundColor="transparent"
                        paddingLeft="15"
                        absolute
                    />
                </Card.Content>
            </Card>

            {/* Subject Performance List */}
            <View style={styles.subjectsSection}>
                <Text style={styles.sectionTitle}>Subject Details</Text>
                {progressData?.subjects?.map((subject: any) => {
                    const performance = getPerformanceLevel(subject.average);
                    return (
                        <Card key={subject.id} style={styles.subjectCard}>
                            <Card.Content>
                                <View style={styles.subjectHeader}>
                                    <View style={styles.subjectTitleContainer}>
                                        <View style={[styles.subjectIcon, { backgroundColor: subject.color + '20' }]}>
                                            <Icon name={subject.icon} size={24} color={subject.color} />
                                        </View>
                                        <View>
                                            <Text style={styles.subjectName}>{subject.name}</Text>
                                            <Text style={styles.subjectGrade}>Grade: {subject.grade}</Text>
                                        </View>
                                    </View>
                                    <View style={styles.subjectStats}>
                                        <Text style={styles.subjectPercentage}>{subject.average}%</Text>
                                        <Text style={styles.subjectRank}>Rank #{subject.rank}</Text>
                                    </View>
                                </View>

                                <View style={styles.subjectProgress}>
                                    <View style={styles.progressBarSmall}>
                                        <View
                                            style={[
                                                styles.progressFillSmall,
                                                { width: `${subject.average}%`, backgroundColor: subject.color }
                                            ]}
                                        />
                                    </View>
                                </View>

                                <View style={styles.subjectMetrics}>
                                    <View style={styles.metricItem}>
                                        <Icon name="star" size={16} color={subject.color} />
                                        <Text style={styles.metricText}>Obtained: {subject.obtainedMarks}</Text>
                                    </View>
                                    <View style={styles.metricItem}>
                                        <Icon name="trophy" size={16} color={subject.color} />
                                        <Text style={styles.metricText}>Total: {subject.totalMarks}</Text>
                                    </View>
                                </View>

                                <View style={styles.topicsContainer}>
                                    <View style={styles.strongTopics}>
                                        <Icon name="check-circle" size={14} color="#10b981" />
                                        <Text style={styles.topicsLabel}>Strong: </Text>
                                        <Text style={styles.strongTopicsText}>{subject.strongTopics.join(', ')}</Text>
                                    </View>
                                    <View style={styles.weakTopics}>
                                        <Icon name="alert-circle" size={14} color="#ef4444" />
                                        <Text style={styles.topicsLabel}>Needs Work: </Text>
                                        <Text style={styles.weakTopicsText}>{subject.weakTopics.join(', ')}</Text>
                                    </View>
                                </View>

                                {subject.teacherFeedback && (
                                    <View style={styles.feedbackContainer}>
                                        <Icon name="comment" size={16} color="#667eea" />
                                        <Text style={styles.feedbackText}>{subject.teacherFeedback}</Text>
                                    </View>
                                )}
                            </Card.Content>
                        </Card>
                    );
                })}
            </View>

            {/* Performance Trend Chart */}
            <Card style={styles.chartCard}>
                <Card.Title
                    title="Performance Trend"
                    left={(props) => <Icon name="chart-line" size={24} color="#667eea" />}
                    right={(props) => (
                        <View style={styles.chartLegend}>
                            <View style={styles.legendItem}>
                                <View style={[styles.legendDot, { backgroundColor: '#667eea' }]} />
                                <Text style={styles.legendText}>Overall</Text>
                            </View>
                        </View>
                    )}
                />
                <Card.Content>
                    <LineChart
                        data={{
                            labels: progressData?.trends.labels,
                            datasets: [
                                {
                                    data: progressData?.trends.overall,
                                    color: (opacity = 1) => `rgba(102, 126, 234, ${opacity})`,
                                    strokeWidth: 3,
                                },
                                {
                                    data: progressData?.trends.mathematics,
                                    color: (opacity = 1) => `rgba(102, 126, 234, ${opacity})`,
                                    strokeWidth: 1,
                                },
                                {
                                    data: progressData?.trends.physics,
                                    color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
                                    strokeWidth: 1,
                                },
                                {
                                    data: progressData?.trends.chemistry,
                                    color: (opacity = 1) => `rgba(245, 158, 11, ${opacity})`,
                                    strokeWidth: 1,
                                },
                            ],
                        }}
                        width={width - 64}
                        height={220}
                        chartConfig={chartConfig}
                        bezier
                        style={styles.chart}
                    />
                </Card.Content>
            </Card>

            {/* Exam History */}
            <Card style={styles.chartCard}>
                <Card.Title
                    title="Exam History"
                    left={(props) => <Icon name="calendar-check" size={24} color="#667eea" />}
                />
                <Card.Content>
                    {progressData?.exams?.map((exam, index) => (
                        <View key={exam.id} style={styles.examItem}>
                            <View style={styles.examInfo}>
                                <Text style={styles.examName}>{exam.name}</Text>
                                <Text style={styles.examDate}>{moment(exam.date).format('MMM DD, YYYY')}</Text>
                            </View>
                            <View style={styles.examResult}>
                                <Text style={styles.examPercentage}>{exam.percentage}%</Text>
                                <Badge style={[styles.examGrade, { backgroundColor: getGradeColor(exam.grade) }]}>
                                    {exam.grade}
                                </Badge>
                            </View>
                        </View>
                    ))}
                </Card.Content>
            </Card>

            {/* Upcoming Exams */}
            <Card style={styles.chartCard}>
                <Card.Title
                    title="Upcoming Exams"
                    left={(props) => <Icon name="clock-alert" size={24} color="#f59e0b" />}
                />
                <Card.Content>
                    {progressData?.upcomingExams?.map((exam) => (
                        <LinearGradient
                            key={exam.id}
                            colors={['#fef3c7', '#fde68a']}
                            style={styles.upcomingExam}
                        >
                            <View style={styles.upcomingExamHeader}>
                                <Text style={styles.upcomingExamName}>{exam.name}</Text>
                                <Text style={styles.upcomingExamDate}>
                                    {moment(exam.date).format('MMM DD, YYYY')}
                                </Text>
                            </View>
                            <Text style={styles.upcomingExamSubject}>{exam.subject}</Text>
                            <Text style={styles.upcomingExamSyllabus}>Syllabus: {exam.syllabus}</Text>
                            <View style={styles.daysRemaining}>
                                <Icon name="calendar" size={14} color="#d97706" />
                                <Text style={styles.daysRemainingText}>
                                    {moment(exam.date).diff(moment(), 'days')} days remaining
                                </Text>
                            </View>
                        </LinearGradient>
                    ))}
                </Card.Content>
            </Card>

            {/* Performance Insights */}
            <Card style={styles.insightsCard}>
                <Card.Title
                    title="Performance Insights"
                    left={(props) => <Icon name="lightbulb" size={24} color="#f59e0b" />}
                />
                <Card.Content>
                    <View style={styles.insightsSection}>
                        <Text style={styles.insightsSubtitle}>Strengths</Text>
                        <View style={styles.tagsContainer}>
                            {progressData?.insights.strengths?.map((strength, index) => (
                                <Chip key={index} style={styles.strengthChip} textStyle={styles.strengthChipText}>
                                    {strength}
                                </Chip>
                            ))}
                        </View>
                    </View>

                    <View style={styles.insightsSection}>
                        <Text style={styles.insightsSubtitle}>Areas for Improvement</Text>
                        <View style={styles.tagsContainer}>
                            {progressData?.insights.improvements?.map((improvement, index) => (
                                <Chip key={index} style={styles.improvementChip} textStyle={styles.improvementChipText}>
                                    {improvement}
                                </Chip>
                            ))}
                        </View>
                    </View>

                    <View style={styles.insightsSection}>
                        <Text style={styles.insightsSubtitle}>Recommendations</Text>
                        {progressData?.insights.recommendations?.map((rec, index) => (
                            <View key={index} style={styles.recommendationItem}>
                                <Icon name="arrow-right-circle" size={16} color="#667eea" />
                                <Text style={styles.recommendationText}>{rec}</Text>
                            </View>
                        ))}
                    </View>
                </Card.Content>
            </Card>

            {/* Download Report Button */}
            <TouchableOpacity style={styles.downloadButton}>
                <LinearGradient
                    colors={['#667eea', '#764ba2']}
                    style={styles.downloadGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                >
                    <Icon name="download" size={24} color="#fff" />
                    <Text style={styles.downloadText}>Download Progress Report</Text>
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
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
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
    overallCard: {
        margin: 16,
        marginTop: -20,
        borderRadius: 16,
        elevation: 8,
        overflow: 'hidden',
    },
    overallGradient: {
        padding: 20,
    },
    overallHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    overallTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    gradeBadge: {
        fontSize: 14,
        fontWeight: 'bold',
        paddingHorizontal: 12,
        paddingVertical: 4,
    },
    overallStats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20,
    },
    overallStat: {
        alignItems: 'center',
    },
    overallStatValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#667eea',
    },
    overallStatLabel: {
        fontSize: 12,
        color: '#666',
        marginTop: 4,
    },
    statDivider: {
        width: 1,
        height: 40,
        backgroundColor: '#e0e0e0',
    },
    progressContainer: {
        marginTop: 10,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    progressLabel: {
        fontSize: 14,
        color: '#666',
    },
    progressPercent: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#667eea',
    },
    progressBar: {
        height: 8,
        backgroundColor: '#e0e0e0',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 4,
    },
    chartCard: {
        marginHorizontal: 16,
        marginBottom: 16,
        borderRadius: 16,
        elevation: 4,
    },
    chart: {
        marginVertical: 8,
        borderRadius: 16,
    },
    chartLegend: {
        flexDirection: 'row',
        marginRight: 16,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',

    },
    legendDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 4,
    },
    legendText: {
        fontSize: 10,
        color: '#666',
    },
    subjectsSection: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 16,
    },
    subjectCard: {
        marginBottom: 16,
        borderRadius: 12,
        elevation: 2,
    },
    subjectHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    subjectTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    subjectIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    subjectName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    subjectGrade: {
        fontSize: 12,
        color: '#666',
        marginTop: 2,
    },
    subjectStats: {
        alignItems: 'flex-end',
    },
    subjectPercentage: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    subjectRank: {
        fontSize: 11,
        color: '#666',
        marginTop: 2,
    },
    subjectProgress: {
        marginBottom: 12,
    },
    progressBarSmall: {
        height: 6,
        backgroundColor: '#f0f0f0',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFillSmall: {
        height: '100%',
        borderRadius: 3,
    },
    subjectMetrics: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    metricItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    metricText: {
        fontSize: 12,
        color: '#666',
        marginLeft: 4,
    },
    topicsContainer: {
        marginBottom: 12,
    },
    strongTopics: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
        flexWrap: 'wrap',
    },
    weakTopics: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    topicsLabel: {
        fontSize: 12,
        color: '#666',
    },
    strongTopicsText: {
        fontSize: 12,
        color: '#10b981',
        flex: 1,
    },
    weakTopicsText: {
        fontSize: 12,
        color: '#ef4444',
        flex: 1,
    },
    feedbackContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 12,
        marginTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    feedbackText: {
        fontSize: 12,
        color: '#666',
        marginLeft: 8,
        flex: 1,
    },
    examItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    examInfo: {
        flex: 1,
    },
    examName: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
    },
    examDate: {
        fontSize: 11,
        color: '#999',
        marginTop: 2,
    },
    examResult: {
        alignItems: 'flex-end',
    },
    examPercentage: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#667eea',
        marginBottom: 4,
    },
    examGrade: {
        fontSize: 11,
    },
    upcomingExam: {
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    upcomingExamHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    upcomingExamName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#92400e',
    },
    upcomingExamDate: {
        fontSize: 12,
        color: '#92400e',
    },
    upcomingExamSubject: {
        fontSize: 14,
        color: '#78350f',
        marginBottom: 4,
    },
    upcomingExamSyllabus: {
        fontSize: 12,
        color: '#78350f',
        marginBottom: 8,
    },
    daysRemaining: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    daysRemainingText: {
        fontSize: 11,
        color: '#d97706',
        marginLeft: 4,
    },
    insightsCard: {
        marginHorizontal: 16,
        marginBottom: 16,
        borderRadius: 16,
        elevation: 4,
    },
    insightsSection: {
        marginBottom: 20,
    },
    insightsSubtitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 12,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    strengthChip: {
        backgroundColor: '#d1fae5',
        marginRight: 8,
        marginBottom: 8,
    },
    strengthChipText: {
        color: '#10b981',
        fontSize: 12,
    },
    improvementChip: {
        backgroundColor: '#fee2e2',
        marginRight: 8,
        marginBottom: 8,
    },
    improvementChipText: {
        color: '#ef4444',
        fontSize: 12,
    },
    recommendationItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    recommendationText: {
        fontSize: 13,
        color: '#666',
        marginLeft: 8,
        flex: 1,
    },
    downloadButton: {
        marginHorizontal: 16,
        marginBottom: 40,
        borderRadius: 12,
        overflow: 'hidden',
    },
    downloadGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        gap: 12,
    },
    downloadText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
    },
});

export default ProgressScreen;