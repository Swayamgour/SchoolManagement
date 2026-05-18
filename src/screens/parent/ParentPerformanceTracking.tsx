// src/screens/parent/ParentPerformanceTracking.tsx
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
import { Card, ProgressBar, Badge, Chip } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { LineChart, BarChart } from 'react-native-chart-kit';
import moment from 'moment';

const { width } = Dimensions.get('window');

const ParentPerformanceTracking = ({ navigation }) => {
    const [refreshing, setRefreshing] = useState(false);
    const [selectedPeriod, setSelectedPeriod] = useState('monthly');
    const [animatedValue] = useState(new Animated.Value(0));
    const [performanceData, setPerformanceData] = useState({
        childName: 'Rahul Sharma',
        overall: {
            average: 87,
            rank: 5,
            totalStudents: 45,
            grade: 'A',
            trend: '+5%',
        },
        subjects: [
            { name: 'Mathematics', marks: [82, 85, 88, 90, 87, 92], average: 87, grade: 'A', trend: 'up', color: '#667eea' },
            { name: 'Physics', marks: [75, 78, 82, 85, 86, 88], average: 82, grade: 'B+', trend: 'up', color: '#10b981' },
            { name: 'Chemistry', marks: [80, 82, 85, 84, 87, 89], average: 84.5, grade: 'A-', trend: 'up', color: '#f59e0b' },
            { name: 'English', marks: [88, 90, 92, 91, 93, 94], average: 91.3, grade: 'A+', trend: 'up', color: '#ef4444' },
            { name: 'Computer Science', marks: [90, 92, 94, 95, 96, 97], average: 94, grade: 'A+', trend: 'up', color: '#8b5cf6' },
        ],
        exams: [
            { name: 'Mid Term 1', date: '2024-06-15', percentage: 82, grade: 'B+' },
            { name: 'Mid Term 2', date: '2024-08-20', percentage: 85, grade: 'A' },
            { name: 'Pre Final', date: '2024-10-10', percentage: 88, grade: 'A' },
            { name: 'Final Exam', date: '2024-12-05', percentage: 92, grade: 'A+' },
        ],
        comparisons: {
            classAverage: 78,
            aboveAverage: true,
            improvement: 7,
        },
        weakTopics: [
            { subject: 'Mathematics', topics: ['Trigonometry', 'Calculus'], priority: 'high' },
            { subject: 'Physics', topics: ['Thermodynamics', 'Waves'], priority: 'medium' },
        ],
        strongTopics: [
            { subject: 'Computer Science', topics: ['Programming', 'Algorithms'] },
            { subject: 'English', topics: ['Literature', 'Writing'] },
        ],
        recommendations: [
            'Practice more numerical problems in Physics',
            'Review calculus concepts regularly',
            'Participate in group study for Chemistry',
        ],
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

    const getGradeColor = (grade: string) => {
        switch (grade) {
            case 'A+': return '#10b981';
            case 'A': return '#667eea';
            case 'A-': return '#8b5cf6';
            case 'B+': return '#f59e0b';
            default: return '#ef4444';
        }
    };

    const getTrendIcon = (trend: string) => {
        return trend === 'up' ? 'trending-up' : 'trending-down';
    };

    const getTrendColor = (trend: string) => {
        return trend === 'up' ? '#10b981' : '#ef4444';
    };

    const scale = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0.95, 1],
    });

    const performanceChartData = {
        labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
            {
                data: [82, 84, 85, 87, 88, 90, 92],
                color: (opacity = 1) => `rgba(102, 126, 234, ${opacity})`,
                strokeWidth: 2,
            },
        ],
    };

    const subjectComparisonData = {
        labels: performanceData.subjects.map(s => s.name.substring(0, 4)),
        datasets: [
            {
                data: performanceData.subjects.map(s => s.average),
                color: (opacity = 1) => `rgba(102, 126, 234, ${opacity})`,
            },
            {
                data: performanceData.subjects.map(() => performanceData.comparisons.classAverage),
                color: (opacity = 1) => `rgba(239, 68, 68, ${opacity})`,
            },
        ],
    };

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
                end={{ x: 1, y: 1 }}
            >
                <View style={styles.headerPattern}>
                    <Icon name="chart-line" size={50} color="rgba(255,255,255,0.1)" style={styles.pattern1} />
                    <Icon name="trophy" size={30} color="rgba(255,255,255,0.1)" style={styles.pattern2} />
                </View>

                <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>Performance Tracking</Text>
                    <Text style={styles.headerSubtitle}>{performanceData.childName}'s academic progress</Text>
                </View>
            </LinearGradient>

            {/* Period Selector */}
            <View style={styles.periodSelector}>
                <TouchableOpacity
                    style={[styles.periodOption, selectedPeriod === 'weekly' && styles.activePeriod]}
                    onPress={() => setSelectedPeriod('weekly')}
                >
                    <Text style={[styles.periodText, selectedPeriod === 'weekly' && styles.activePeriodText]}>Weekly</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.periodOption, selectedPeriod === 'monthly' && styles.activePeriod]}
                    onPress={() => setSelectedPeriod('monthly')}
                >
                    <Text style={[styles.periodText, selectedPeriod === 'monthly' && styles.activePeriodText]}>Monthly</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.periodOption, selectedPeriod === 'yearly' && styles.activePeriod]}
                    onPress={() => setSelectedPeriod('yearly')}
                >
                    <Text style={[styles.periodText, selectedPeriod === 'yearly' && styles.activePeriodText]}>Yearly</Text>
                </TouchableOpacity>
            </View>

            {/* Overall Performance Card */}
            <Animated.View style={[styles.overallCard, { transform: [{ scale }] }]}>
                <LinearGradient
                    colors={['#fff', '#f8f9fa']}
                    style={styles.cardGradient}
                >
                    <Text style={styles.cardTitle}>Overall Performance</Text>
                    <View style={styles.overallStats}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{performanceData.overall.average}%</Text>
                            <Text style={styles.statLabel}>Average</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>#{performanceData.overall.rank}</Text>
                            <Text style={styles.statLabel}>Class Rank</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Badge style={[styles.gradeBadge, { backgroundColor: getGradeColor(performanceData.overall.grade) }]}>
                                {performanceData.overall.grade}
                            </Badge>
                            <Text style={styles.statLabel}>Grade</Text>
                        </View>
                    </View>

                    <View style={styles.comparisonContainer}>
                        <View style={styles.comparisonItem}>
                            <Icon name="chart-line" size={20} color="#10b981" />
                            <Text style={styles.comparisonText}>
                                {performanceData.comparisons.improvement}% improvement from last term
                            </Text>
                        </View>
                        <View style={styles.comparisonItem}>
                            <Icon name="school" size={20} color="#667eea" />
                            <Text style={styles.comparisonText}>
                                {performanceData.comparisons.aboveAverage ? 'Above' : 'Below'} class average by {Math.abs(performanceData.overall.average - performanceData.comparisons.classAverage)}%
                            </Text>
                        </View>
                    </View>
                </LinearGradient>
            </Animated.View>

           

            {/* Subject-wise Performance */}
            <View style={styles.subjectsSection}>
                <Text style={styles.sectionTitle}>Subject-wise Performance</Text>
                {performanceData.subjects.map((subject, index) => (
                    <Animated.View key={index} style={{ transform: [{ scale }] }}>
                        <Card style={styles.subjectCard}>
                            <LinearGradient
                                colors={['#fff', '#f8f9fa']}
                                style={styles.subjectGradient}
                            >
                                <View style={styles.subjectHeader}>
                                    <View>
                                        <Text style={styles.subjectName}>{subject.name}</Text>
                                        <Text style={styles.subjectAverage}>Average: {subject.average}%</Text>
                                    </View>
                                    <View style={styles.subjectStats}>
                                        <Badge style={[styles.subjectGrade, { backgroundColor: getGradeColor(subject.grade) }]}>
                                            {subject.grade}
                                        </Badge>
                                        <Icon name={getTrendIcon(subject.trend)} size={20} color={getTrendColor(subject.trend)} />
                                    </View>
                                </View>

                                <View style={styles.progressContainer}>
                                    <ProgressBar
                                        progress={subject.average / 100}
                                        color={subject.color}
                                        style={styles.progressBar}
                                    />
                                </View>

                                <View style={styles.marksPreview}>
                                    {subject.marks.map((mark, idx) => (
                                        <View key={idx} style={styles.markItem}>
                                            <Text style={styles.markLabel}>Month {idx + 1}</Text>
                                            <Text style={[styles.markValue, { color: subject.color }]}>{mark}%</Text>
                                        </View>
                                    ))}
                                </View>
                            </LinearGradient>
                        </Card>
                    </Animated.View>
                ))}
            </View>

           
           

            {/* Strong & Weak Topics */}
            <View style={styles.topicsSection}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Performance Insights</Text>
                </View>

                <Card style={styles.strongTopicsCard}>
                    <LinearGradient
                        colors={['#10b98115', '#10b98105']}
                        style={styles.topicGradient}
                    >
                        <View style={styles.topicHeader}>
                            <Icon name="star" size={24} color="#10b981" />
                            <Text style={styles.strongTitle}>Strong Areas</Text>
                        </View>
                        {performanceData.strongTopics.map((topic, idx) => (
                            <View key={idx} style={styles.topicItem}>
                                <Text style={styles.topicSubject}>{topic.subject}:</Text>
                                <Text style={styles.topicList}>{topic.topics.join(', ')}</Text>
                            </View>
                        ))}
                    </LinearGradient>
                </Card>

                <Card style={styles.weakTopicsCard}>
                    <LinearGradient
                        colors={['#ef444415', '#ef444405']}
                        style={styles.topicGradient}
                    >
                        <View style={styles.topicHeader}>
                            <Icon name="alert" size={24} color="#ef4444" />
                            <Text style={styles.weakTitle}>Areas for Improvement</Text>
                        </View>
                        {performanceData.weakTopics.map((topic, idx) => (
                            <View key={idx} style={styles.topicItem}>
                                <Text style={styles.topicSubject}>{topic.subject}:</Text>
                                <Text style={styles.topicList}>{topic.topics.join(', ')}</Text>
                                <Badge style={[styles.priorityBadge, { backgroundColor: topic.priority === 'high' ? '#ef4444' : '#f59e0b' }]}>
                                    {topic.priority}
                                </Badge>
                            </View>
                        ))}
                    </LinearGradient>
                </Card>
            </View>

            {/* Recommendations */}
            <Card style={styles.recommendationsCard}>
                <LinearGradient
                    colors={['#fef3c7', '#fde68a']}
                    style={styles.recommendationGradient}
                >
                    <View style={styles.recommendationHeader}>
                        <Icon name="lightbulb" size={24} color="#f59e0b" />
                        <Text style={styles.recommendationTitle}>Recommendations</Text>
                    </View>
                    {performanceData.recommendations.map((rec, idx) => (
                        <View key={idx} style={styles.recommendationItem}>
                            <Icon name="arrow-right-circle" size={16} color="#f59e0b" />
                            <Text style={styles.recommendationText}>{rec}</Text>
                        </View>
                    ))}
                </LinearGradient>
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
                    <Text style={styles.downloadText}>Download Full Report</Text>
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
    periodSelector: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        marginHorizontal: 16,
        marginTop: -20,
        marginBottom: 16,
        borderRadius: 12,
        padding: 4,
        elevation: 4,
    },
    periodOption: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 8,
    },
    activePeriod: {
        backgroundColor: '#667eea',
    },
    periodText: {
        fontSize: 14,
        color: '#666',
        fontWeight: '500',
    },
    activePeriodText: {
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
        padding: 20,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 16,
    },
    overallStats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginBottom: 20,
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#667eea',
    },
    statLabel: {
        fontSize: 12,
        color: '#666',
        marginTop: 4,
    },
    statDivider: {
        width: 1,
        height: 40,
        backgroundColor: '#e0e0e0',
    },
    gradeBadge: {
        fontSize: 16,
        fontWeight: 'bold',
        paddingHorizontal: 12,
        // paddingVertical: 6,
        marginBottom: 4,
    },
    comparisonContainer: {
        marginTop: 10,
        paddingTop: 15,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    comparisonItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 10,
    },
    comparisonText: {
        fontSize: 13,
        color: '#666',
        flex: 1,
    },
    chartCard: {
        marginHorizontal: 16,
        marginBottom: 16,
        borderRadius: 20,
        overflow: 'hidden',
        elevation: 4,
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
    chart: {
        marginVertical: 8,
        borderRadius: 16,
    },
    legend: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
        marginTop: 12,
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
    subjectsSection: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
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
    subjectName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    subjectAverage: {
        fontSize: 12,
        color: '#666',
        marginTop: 2,
    },
    subjectStats: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    subjectGrade: {
        paddingHorizontal: 8,
        // paddingVertical: 4,
    },
    progressContainer: {
        marginBottom: 12,
    },
    progressBar: {
        height: 8,
        borderRadius: 4,
    },
    marksPreview: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 12,
    },
    markItem: {
        alignItems: 'center',
    },
    markLabel: {
        fontSize: 10,
        color: '#999',
    },
    markValue: {
        fontSize: 12,
        fontWeight: 'bold',
        marginTop: 2,
    },
    topicsSection: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    strongTopicsCard: {
        marginBottom: 12,
        borderRadius: 16,
        overflow: 'hidden',
    },
    weakTopicsCard: {
        marginBottom: 12,
        borderRadius: 16,
        overflow: 'hidden',
    },
    topicGradient: {
        padding: 16,
    },
    topicHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 12,
    },
    strongTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#10b981',
    },
    weakTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#ef4444',
    },
    topicItem: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        marginBottom: 10,
        gap: 6,
    },
    topicSubject: {
        fontSize: 13,
        fontWeight: '500',
        color: '#333',
    },
    topicList: {
        fontSize: 12,
        color: '#666',
        flex: 1,
    },
    priorityBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
    },
    recommendationsCard: {
        marginHorizontal: 16,
        marginBottom: 16,
        borderRadius: 20,
        overflow: 'hidden',
    },
    recommendationGradient: {
        padding: 20,
    },
    recommendationHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 15,
    },
    recommendationTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#92400e',
    },
    recommendationItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 10,
    },
    recommendationText: {
        fontSize: 13,
        color: '#78350f',
        flex: 1,
    },
    downloadButton: {
        marginHorizontal: 16,
        marginBottom: 30,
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

export default ParentPerformanceTracking;