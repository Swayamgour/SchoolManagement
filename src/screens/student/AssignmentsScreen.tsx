// src/screens/student/AssignmentsScreen.tsx
import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Modal,
    Alert,
    RefreshControl,
    Platform,
    Dimensions,
    Animated,
    ActivityIndicator,
} from 'react-native';
import { Card, Button, Chip,  ProgressBar, Badge, IconButton } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import moment from 'moment';

const { width, height } = Dimensions.get('window');

const AssignmentsScreen = () => {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [submissionModal, setSubmissionModal] = useState(false);
    const [selectedFile, setSelectedFile] = useState<any>(null);
    const [remarks, setRemarks] = useState('');
    const [filter, setFilter] = useState('all');
    const [uploading, setUploading] = useState(false);
    const [animatedValue] = useState(new Animated.Value(0));

    useEffect(() => {
        fetchAssignments();
        animateStats();
    }, []);

    const animateStats = () => {
        Animated.spring(animatedValue, {
            toValue: 1,
            friction: 3,
            useNativeDriver: true,
        }).start();
    };

    const fetchAssignments = async () => {
        setLoading(true);
        setTimeout(() => {
            const mockAssignments = [
                {
                    id: '1',
                    title: 'Mathematics Assignment - Quadratic Equations',
                    description: 'Solve all quadratic equations from chapter 4. Show complete steps for each solution.',
                    subject: 'Mathematics',
                    subjectColor: '#667eea',
                    subjectIcon: 'calculator',
                    dueDate: '2024-01-25',
                    dueTime: '11:59 PM',
                    totalMarks: 50,
                    status: 'pending',
                    attachments: [
                        { name: 'Assignment_Questions.pdf', url: 'https://example.com/file1.pdf', size: '2.4 MB' },
                        { name: 'Reference_Material.pdf', url: 'https://example.com/file2.pdf', size: '1.8 MB' }
                    ],
                    createdAt: '2024-01-20',
                    priority: 'high',
                    teacher: 'Mrs. Sharma',
                },
                {
                    id: '2',
                    title: 'Physics Lab Report - Ohm\'s Law',
                    description: 'Prepare a detailed lab report on Ohm\'s law experiment including aim, apparatus, procedure, observations, and conclusion.',
                    subject: 'Physics',
                    subjectColor: '#10b981',
                    subjectIcon: 'atom',
                    dueDate: '2024-01-28',
                    dueTime: '11:59 PM',
                    totalMarks: 30,
                    status: 'submitted',
                    submittedDate: '2024-01-22',
                    obtainedMarks: 28,
                    feedback: 'Well written! Good observations.',
                    attachments: [
                        { name: 'Lab_Report_Template.pdf', url: 'https://example.com/template.pdf', size: '1.2 MB' }
                    ],
                    createdAt: '2024-01-18',
                    priority: 'medium',
                    teacher: 'Mr. Kumar',
                },
                {
                    id: '3',
                    title: 'English Essay - Environmental Conservation',
                    description: 'Write an essay of 500-700 words on "Role of Youth in Environmental Conservation". Include practical examples.',
                    subject: 'English',
                    subjectColor: '#f59e0b',
                    subjectIcon: 'book-open-variant',
                    dueDate: '2024-01-22',
                    dueTime: '11:59 PM',
                    totalMarks: 20,
                    status: 'overdue',
                    attachments: [],
                    createdAt: '2024-01-15',
                    priority: 'high',
                    teacher: 'Ms. Singh',
                },
                {
                    id: '4',
                    title: 'Chemistry Assignment - Periodic Table',
                    description: 'Learn and memorize the periodic table. Write down the properties of first 20 elements.',
                    subject: 'Chemistry',
                    subjectColor: '#ef4444',
                    subjectIcon: 'flask',
                    dueDate: '2024-01-30',
                    dueTime: '11:59 PM',
                    totalMarks: 40,
                    status: 'pending',
                    attachments: [
                        { name: 'Periodic_Table_Chart.pdf', url: 'https://example.com/periodic.pdf', size: '3.1 MB' },
                        { name: 'Element_Properties.xlsx', url: 'https://example.com/properties.xlsx', size: '0.5 MB' }
                    ],
                    createdAt: '2024-01-19',
                    priority: 'low',
                    teacher: 'Mrs. Verma',
                },
                {
                    id: '5',
                    title: 'Computer Science - Web Development Project',
                    description: 'Create a personal portfolio website using HTML, CSS, and JavaScript. Must be responsive.',
                    subject: 'Computer Science',
                    subjectColor: '#8b5cf6',
                    subjectIcon: 'laptop',
                    dueDate: '2024-02-05',
                    dueTime: '11:59 PM',
                    totalMarks: 100,
                    status: 'pending',
                    attachments: [
                        { name: 'Project_Requirements.pdf', url: 'https://example.com/project_req.pdf', size: '2.1 MB' },
                        { name: 'Sample_Website.zip', url: 'https://example.com/sample.zip', size: '5.2 MB' }
                    ],
                    createdAt: '2024-01-21',
                    priority: 'medium',
                    teacher: 'Mr. Patel',
                }
            ];
            setAssignments(mockAssignments);
            setLoading(false);
        }, 1500);
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchAssignments();
        setRefreshing(false);
    };

    const handleSubmitAssignment = async () => {
        if (!selectedFile) {
            Alert.alert('Error', 'Please select a file to submit');
            return;
        }

        setUploading(true);
        setTimeout(() => {
            setUploading(false);
            setSubmissionModal(false);
            setSelectedFile(null);
            setRemarks('');
            Alert.alert('Success', 'Assignment submitted successfully!');
            fetchAssignments();
        }, 2000);
    };

    const getStatusColor = (status: any) => {
        switch (status) {
            case 'submitted': return '#10b981';
            case 'pending': return '#f59e0b';
            case 'overdue': return '#ef4444';
            default: return '#6b7280';
        }
    };

    const getStatusIcon = (status: any) => {
        switch (status) {
            case 'submitted': return 'check-circle';
            case 'pending': return 'clock-outline';
            case 'overdue': return 'alert-circle';
            default: return 'help-circle';
        }
    };

    const getPriorityColor = (priority: any) => {
        switch (priority) {
            case 'high': return '#ef4444';
            case 'medium': return '#f59e0b';
            case 'low': return '#10b981';
            default: return '#6b7280';
        }
    };

    const getPriorityIcon = (priority: any) => {
        switch (priority) {
            case 'high': return 'arrow-up-bold';
            case 'medium': return 'minus';
            case 'low': return 'arrow-down-bold';
            default: return 'circle';
        }
    };

    const getDaysRemaining = (dueDate: any) => {
        const today = moment();
        const due = moment(dueDate);
        const daysLeft = due.diff(today, 'days');

        if (daysLeft < 0) return { text: 'Overdue', color: '#ef4444', icon: 'alert-circle' };
        if (daysLeft === 0) return { text: 'Due today', color: '#f59e0b', icon: 'clock-alert' };
        if (daysLeft <= 3) return { text: `${daysLeft} days left`, color: '#ef4444', icon: 'clock-fast' };
        return { text: `${daysLeft} days left`, color: '#10b981', icon: 'calendar-clock' };
    };

    const filteredAssignments = assignments.filter((assignment: any) => {
        if (filter === 'all') return true;
        return assignment.status === filter;
    });

    const getStatistics = () => {
        const total = assignments.length;
        const submitted = assignments.filter((a: any) => a.status === 'submitted').length;
        const pending = assignments.filter((a: any) => a.status === 'pending').length;
        const overdue = assignments.filter((a: any) => a.status === 'overdue').length;
        const completionRate = (submitted / total) * 100;

        return { total, submitted, pending, overdue, completionRate };
    };

    const stats = getStatistics();
    const scale = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0.95, 1],
    });

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#667eea" />
                <Text style={styles.loadingText}>Loading assignments...</Text>
            </View>
        );
    }

    return (
        <ScrollView
            style={styles.container}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#667eea']} tintColor="#667eea" />
            }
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
                    <Icon name="book-open" size={50} color="rgba(255,255,255,0.1)" style={styles.pattern1} />
                    <Icon name="clipboard-list" size={30} color="rgba(255,255,255,0.1)" style={styles.pattern2} />
                    <Icon name="school" size={40} color="rgba(255,255,255,0.1)" style={styles.pattern3} />
                </View>
                <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>Assignments</Text>
                    <Text style={styles.headerSubtitle}>Track and submit your work</Text>
                </View>
            </LinearGradient>

            {/* Statistics Cards */}
            <Animated.View style={[styles.statsContainer, { transform: [{ scale }] }]}>
                <TouchableOpacity style={styles.statCard} activeOpacity={0.9}>
                    <LinearGradient
                        colors={['#667eea', '#764ba2']}
                        style={styles.statGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <View style={styles.statIconBg}>
                            <Icon name="book-open-variant" size={24} color="#fff" />
                        </View>
                        <Text style={styles.statNumber}>{stats.total}</Text>
                        <Text style={styles.statLabel}>Total</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity style={styles.statCard} activeOpacity={0.9}>
                    <LinearGradient
                        colors={['#10b981', '#059669']}
                        style={styles.statGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <View style={styles.statIconBg}>
                            <Icon name="check-circle" size={24} color="#fff" />
                        </View>
                        <Text style={styles.statNumber}>{stats.submitted}</Text>
                        <Text style={styles.statLabel}>Submitted</Text>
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
                            <Icon name="clock-outline" size={24} color="#fff" />
                        </View>
                        <Text style={styles.statNumber}>{stats.pending}</Text>
                        <Text style={styles.statLabel}>Pending</Text>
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
                            <Icon name="alert-circle" size={24} color="#fff" />
                        </View>
                        <Text style={styles.statNumber}>{stats.overdue}</Text>
                        <Text style={styles.statLabel}>Overdue</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </Animated.View>

            {/* Completion Progress */}
            <Card style={styles.progressCard}>
                <LinearGradient
                    colors={['#fff', '#f8f9fa']}
                    style={styles.cardGradient}
                >
                    <Card.Content>
                        <View style={styles.progressHeader}>
                            <View style={styles.progressTitleContainer}>
                                <Icon name="progress-check" size={20} color="#667eea" />
                                <Text style={styles.progressTitle}>Completion Rate</Text>
                            </View>
                            <Text style={styles.progressPercentage}>{Math.round(stats.completionRate)}%</Text>
                        </View>
                        <ProgressBar
                            progress={stats.completionRate / 100}
                            color="#667eea"
                            style={styles.progressBar}
                        />
                        <Text style={styles.progressSubtext}>
                            {stats.submitted} out of {stats.total} assignments completed
                        </Text>
                    </Card.Content>
                </LinearGradient>
            </Card>

            {/* Filter Chips */}
            <View style={styles.filterContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <TouchableOpacity onPress={() => setFilter('all')}>
                        <LinearGradient
                            colors={filter === 'all' ? ['#667eea', '#764ba2'] : ['#fff', '#fff']}
                            style={[styles.filterChip, filter === 'all' && styles.activeFilterChip]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Icon name="view-dashboard" size={16} color={filter === 'all' ? '#fff' : '#666'} />
                            <Text style={[styles.filterText, filter === 'all' && styles.activeFilterText]}>All</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setFilter('pending')}>
                        <LinearGradient
                            colors={filter === 'pending' ? ['#f59e0b', '#d97706'] : ['#fff', '#fff']}
                            style={[styles.filterChip, filter === 'pending' && styles.activeFilterChip]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Icon name="clock-outline" size={16} color={filter === 'pending' ? '#fff' : '#f59e0b'} />
                            <Text style={[styles.filterText, filter === 'pending' && styles.activeFilterText]}>Pending</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setFilter('submitted')}>
                        <LinearGradient
                            colors={filter === 'submitted' ? ['#10b981', '#059669'] : ['#fff', '#fff']}
                            style={[styles.filterChip, filter === 'submitted' && styles.activeFilterChip]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Icon name="check-circle" size={16} color={filter === 'submitted' ? '#fff' : '#10b981'} />
                            <Text style={[styles.filterText, filter === 'submitted' && styles.activeFilterText]}>Submitted</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setFilter('overdue')}>
                        <LinearGradient
                            colors={filter === 'overdue' ? ['#ef4444', '#dc2626'] : ['#fff', '#fff']}
                            style={[styles.filterChip, filter === 'overdue' && styles.activeFilterChip]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Icon name="alert-circle" size={16} color={filter === 'overdue' ? '#fff' : '#ef4444'} />
                            <Text style={[styles.filterText, filter === 'overdue' && styles.activeFilterText]}>Overdue</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </ScrollView>
            </View>

            {/* Assignments List */}
            {filteredAssignments.length === 0 ? (
                <View style={styles.emptyState}>
                    <LinearGradient
                        colors={['#f8f9fa', '#fff']}
                        style={styles.emptyStateGradient}
                    >
                        <Icon name="book-open-page-variant" size={80} color="#ccc" />
                        <Text style={styles.emptyStateText}>No assignments found</Text>
                        <Text style={styles.emptyStateSubtext}>Your completed assignments will appear here</Text>
                    </LinearGradient>
                </View>
            ) : (
                filteredAssignments.map((assignment: any, index: number) => {
                    const daysRemaining = getDaysRemaining(assignment.dueDate);
                    return (
                        <Animated.View key={assignment.id} style={{ transform: [{ scale }] }}>
                            <Card style={styles.assignmentCard}>
                                <LinearGradient
                                    colors={[assignment.subjectColor, assignment.subjectColor + 'dd']}
                                    style={styles.assignmentHeader}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                >
                                    <View style={styles.subjectBadge}>
                                        <Icon name={assignment.subjectIcon} size={16} color="#fff" />
                                        <Text style={styles.subjectText}>{assignment.subject}</Text>
                                    </View>
                                    <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(assignment.priority) + '20' }]}>
                                        <Icon name={getPriorityIcon(assignment.priority)} size={12} color={getPriorityColor(assignment.priority)} />
                                        <Text style={[styles.priorityText, { color: getPriorityColor(assignment.priority) }]}>
                                            {assignment.priority.toUpperCase()}
                                        </Text>
                                    </View>
                                </LinearGradient>

                                <Card.Content style={styles.assignmentContent}>
                                    <Text style={styles.assignmentTitle}>{assignment.title}</Text>
                                    <View style={styles.teacherInfo}>
                                        <Icon name="account" size={14} color="#999" />
                                        <Text style={styles.teacherText}>{assignment.teacher}</Text>
                                    </View>
                                    <Text style={styles.assignmentDescription} numberOfLines={2}>
                                        {assignment.description}
                                    </Text>

                                    <View style={styles.infoRow}>
                                        <View style={styles.infoItem}>
                                            <Icon name="calendar" size={16} color="#666" />
                                            <Text style={styles.infoText}>Due: {moment(assignment.dueDate).format('MMM DD, YYYY')}</Text>
                                        </View>
                                        <View style={styles.infoItem}>
                                            <Icon name="star" size={16} color="#666" />
                                            <Text style={styles.infoText}>Marks: {assignment.totalMarks}</Text>
                                        </View>
                                    </View>

                                    <View style={styles.statusRow}>
                                        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(assignment.status) + '15' }]}>
                                            <Icon name={getStatusIcon(assignment.status)} size={14} color={getStatusColor(assignment.status)} />
                                            <Text style={[styles.statusText, { color: getStatusColor(assignment.status) }]}>
                                                {assignment.status.toUpperCase()}
                                            </Text>
                                        </View>
                                        <View style={[styles.daysRemainingBadge, { backgroundColor: daysRemaining.color + '15' }]}>
                                            <Icon name={daysRemaining.icon} size={12} color={daysRemaining.color} />
                                            <Text style={[styles.daysRemainingText, { color: daysRemaining.color }]}>
                                                {daysRemaining.text}
                                            </Text>
                                        </View>
                                    </View>

                                    {assignment.status === 'submitted' && assignment.obtainedMarks && (
                                        <View style={styles.feedbackContainer}>
                                            <LinearGradient
                                                colors={['#10b98115', '#10b98105']}
                                                style={styles.feedbackGradient}
                                            >
                                                <View style={styles.marksContainer}>
                                                    <Text style={styles.marksLabel}>Obtained Marks:</Text>
                                                    <Text style={styles.marksValue}>
                                                        {assignment.obtainedMarks} / {assignment.totalMarks}
                                                    </Text>
                                                </View>
                                                {assignment.feedback && (
                                                    <View style={styles.feedbackBox}>
                                                        <Icon name="comment" size={14} color="#10b981" />
                                                        <Text style={styles.feedbackText}>{assignment.feedback}</Text>
                                                    </View>
                                                )}
                                            </LinearGradient>
                                        </View>
                                    )}

                                    {assignment.attachments.length > 0 && (
                                        <View style={styles.attachmentsContainer}>
                                            <Text style={styles.attachmentsTitle}>Attachments ({assignment.attachments.length})</Text>
                                            {assignment.attachments.map((attachment: any, idx: number) => (
                                                <TouchableOpacity key={idx} style={styles.attachmentItem}>
                                                    <Icon name="file-pdf-box" size={20} color="#ef4444" />
                                                    <View style={styles.attachmentInfo}>
                                                        <Text style={styles.attachmentName}>{attachment.name}</Text>
                                                        <Text style={styles.attachmentSize}>{attachment.size}</Text>
                                                    </View>
                                                    <Icon name="download" size={18} color="#667eea" />
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    )}
                                </Card.Content>

                                {assignment.status !== 'submitted' && (
                                    <Card.Actions style={styles.cardActions}>
                                        <Button
                                            mode="contained"
                                            onPress={() => {
                                                setSelectedAssignment(assignment);
                                                setSubmissionModal(true);
                                            }}
                                            style={styles.submitButton}
                                            labelStyle={styles.submitButtonLabel}
                                            icon="cloud-upload"
                                            buttonColor="#667eea"
                                        >
                                            Submit
                                        </Button>
                                        <Button
                                            mode="outlined"
                                            onPress={() => {
                                                setSelectedAssignment(assignment);
                                                setModalVisible(true);
                                            }}
                                            style={styles.detailsButton}
                                            textColor="#667eea"
                                        >
                                            Details
                                        </Button>
                                    </Card.Actions>
                                )}
                            </Card>
                        </Animated.View>
                    );
                })
            )}

            {/* Assignment Details Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <LinearGradient
                            colors={[selectedAssignment?.subjectColor || '#667eea', (selectedAssignment?.subjectColor || '#667eea') + 'dd']}
                            style={styles.modalHeader}
                        >
                            <Text style={styles.modalTitle}>{selectedAssignment?.title}</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.closeButton}>
                                <Icon name="close" size={24} color="#fff" />
                            </TouchableOpacity>
                        </LinearGradient>

                        <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
                            <View style={styles.modalSection}>
                                <Text style={styles.modalSectionTitle}>Description</Text>
                                <Text style={styles.modalText}>{selectedAssignment?.description}</Text>
                            </View>

                            <View style={styles.modalSection}>
                                <Text style={styles.modalSectionTitle}>Details</Text>
                                <View style={styles.detailRow}>
                                    <Icon name="book" size={20} color="#667eea" />
                                    <Text style={styles.detailText}>Subject: {selectedAssignment?.subject}</Text>
                                </View>
                                <View style={styles.detailRow}>
                                    <Icon name="account" size={20} color="#667eea" />
                                    <Text style={styles.detailText}>Teacher: {selectedAssignment?.teacher}</Text>
                                </View>
                                <View style={styles.detailRow}>
                                    <Icon name="calendar" size={20} color="#667eea" />
                                    <Text style={styles.detailText}>Due: {moment(selectedAssignment?.dueDate).format('MMMM DD, YYYY')}</Text>
                                </View>
                                <View style={styles.detailRow}>
                                    <Icon name="clock" size={20} color="#667eea" />
                                    <Text style={styles.detailText}>Time: {selectedAssignment?.dueTime}</Text>
                                </View>
                                <View style={styles.detailRow}>
                                    <Icon name="star" size={20} color="#667eea" />
                                    <Text style={styles.detailText}>Total Marks: {selectedAssignment?.totalMarks}</Text>
                                </View>
                            </View>

                            {selectedAssignment?.attachments.length > 0 && (
                                <View style={styles.modalSection}>
                                    <Text style={styles.modalSectionTitle}>Materials</Text>
                                    {selectedAssignment.attachments.map((attachment: any, idx: number) => (
                                        <TouchableOpacity key={idx} style={styles.modalAttachment}>
                                            <Icon name="file-pdf-box" size={24} color="#ef4444" />
                                            <View style={styles.modalAttachmentInfo}>
                                                <Text style={styles.modalAttachmentName}>{attachment.name}</Text>
                                                <Text style={styles.modalAttachmentSize}>{attachment.size}</Text>
                                            </View>
                                            <Icon name="open-in-new" size={20} color="#667eea" />
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}
                        </ScrollView>

                        <View style={styles.modalFooter}>
                            <Button
                                mode="contained"
                                onPress={() => {
                                    setModalVisible(false);
                                    setSubmissionModal(true);
                                }}
                                style={styles.modalSubmitButton}
                                buttonColor="#667eea"
                            >
                                Submit Assignment
                            </Button>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Submission Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={submissionModal}
                onRequestClose={() => setSubmissionModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, styles.submissionModal]}>
                        <LinearGradient
                            colors={['#667eea', '#764ba2']}
                            style={styles.modalHeader}
                        >
                            <Text style={styles.modalTitle}>Submit Assignment</Text>
                            <TouchableOpacity onPress={() => setSubmissionModal(false)} style={styles.closeButton}>
                                <Icon name="close" size={24} color="#fff" />
                            </TouchableOpacity>
                        </LinearGradient>

                        <ScrollView style={styles.modalBody}>
                            <View style={styles.submissionInfo}>
                                <Text style={styles.submissionTitle}>{selectedAssignment?.title}</Text>
                                <Text style={styles.submissionSubject}>{selectedAssignment?.subject}</Text>
                            </View>

                            <View style={styles.filePickerContainer}>
                                <Text style={styles.filePickerLabel}>Upload your work</Text>

                                <View style={styles.filePickerButtons}>
                                    <TouchableOpacity style={styles.filePickerButton} >
                                        <LinearGradient
                                            colors={['#667eea15', '#667eea05']}
                                            style={styles.filePickerGradient}
                                        >
                                            <Icon name="file-document" size={32} color="#667eea" />
                                            <Text style={styles.filePickerText}>Document</Text>
                                        </LinearGradient>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={styles.filePickerButton} >
                                        <LinearGradient
                                            colors={['#10b98115', '#10b98105']}
                                            style={styles.filePickerGradient}
                                        >
                                            <Icon name="camera" size={32} color="#10b981" />
                                            <Text style={styles.filePickerText}>Image</Text>
                                        </LinearGradient>
                                    </TouchableOpacity>
                                </View>

                                {selectedFile && (
                                    <View style={styles.selectedFile}>
                                        <Icon name="file-check" size={24} color="#10b981" />
                                        <View style={styles.selectedFileInfo}>
                                            <Text style={styles.selectedFileName}>{selectedFile.name || 'Selected file'}</Text>
                                            <Text style={styles.selectedFileSize}>{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</Text>
                                        </View>
                                        <TouchableOpacity onPress={() => setSelectedFile(null)}>
                                            <Icon name="close-circle" size={20} color="#ef4444" />
                                        </TouchableOpacity>
                                    </View>
                                )}
                            </View>

                            <View style={styles.remarksContainer}>
                                <Text style={styles.remarksLabel}>Remarks (Optional)</Text>
                                <TextInput
                                    style={styles.remarksInput}
                                    multiline
                                    numberOfLines={4}
                                    placeholder="Add any comments for the teacher..."
                                    placeholderTextColor="#999"
                                    value={remarks}
                                    onChangeText={setRemarks}
                                    textAlignVertical="top"
                                />
                            </View>
                        </ScrollView>

                        <View style={styles.modalFooter}>
                            <Button
                                mode="outlined"
                                onPress={() => setSubmissionModal(false)}
                                style={styles.cancelButton}
                                textColor="#ef4444"
                            >
                                Cancel
                            </Button>
                            <Button
                                mode="contained"
                                onPress={handleSubmitAssignment}
                                loading={uploading}
                                disabled={uploading}
                                style={styles.submitFinalButton}
                                icon="cloud-upload"
                                buttonColor="#667eea"
                            >
                                Submit
                            </Button>
                        </View>
                    </View>
                </View>
            </Modal>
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
    statsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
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
        padding: 12,
        alignItems: 'center',
    },
    statIconBg: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 6,
    },
    statNumber: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    statLabel: {
        fontSize: 10,
        color: 'rgba(255,255,255,0.9)',
        marginTop: 2,
    },
    progressCard: {
        marginHorizontal: 16,
        marginBottom: 16,
        marginTop: 16,
        borderRadius: 20,
        overflow: 'hidden',
        elevation: 4,
    },
    cardGradient: {
        // marginTop:
        paddingVertical: 8,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    progressTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    progressTitle: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
    },
    progressPercentage: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#667eea',
    },
    progressBar: {
        height: 8,
        borderRadius: 4,
        marginBottom: 8,
    },
    progressSubtext: {
        fontSize: 11,
        color: '#999',
    },
    filterContainer: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    filterChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 10,
        gap: 6,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    activeFilterChip: {
        borderWidth: 0,
    },
    filterText: {
        fontSize: 13,
        color: '#666',
        fontWeight: '500',
    },
    activeFilterText: {
        color: '#fff',
    },
    assignmentCard: {
        marginHorizontal: 16,
        marginBottom: 16,
        borderRadius: 20,
        overflow: 'hidden',
        elevation: 4,
    },
    assignmentHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 14,
    },
    subjectBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    subjectText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '500',
    },
    priorityBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    priorityText: {
        fontSize: 10,
        fontWeight: 'bold',
    },
    assignmentContent: {
        padding: 16,
    },
    assignmentTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 6,
    },
    teacherInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 10,
    },
    teacherText: {
        fontSize: 12,
        color: '#999',
    },
    assignmentDescription: {
        fontSize: 13,
        color: '#666',
        lineHeight: 18,
        marginBottom: 12,
    },
    infoRow: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 12,
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    infoText: {
        fontSize: 11,
        color: '#666',
    },
    statusRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusText: {
        fontSize: 11,
        fontWeight: '500',
    },
    daysRemainingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 10,
    },
    daysRemainingText: {
        fontSize: 10,
        fontWeight: '500',
    },
    feedbackContainer: {
        marginTop: 12,
        borderRadius: 12,
        overflow: 'hidden',
    },
    feedbackGradient: {
        padding: 12,
    },
    marksContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    marksLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: '#333',
    },
    marksValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#10b981',
    },
    feedbackBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: '#d1fae5',
    },
    feedbackText: {
        fontSize: 11,
        color: '#666',
        flex: 1,
    },
    attachmentsContainer: {
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    attachmentsTitle: {
        fontSize: 12,
        fontWeight: '500',
        color: '#333',
        marginBottom: 8,
    },
    attachmentItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    attachmentInfo: {
        flex: 1,
    },
    attachmentName: {
        fontSize: 12,
        color: '#333',
    },
    attachmentSize: {
        fontSize: 10,
        color: '#999',
        marginTop: 2,
    },
    cardActions: {
        padding: 16,
        paddingTop: 0,
        gap: 10,
    },
    submitButton: {
        flex: 1,
        borderRadius: 10,
    },
    submitButtonLabel: {
        fontSize: 12,
        fontWeight: '500',
    },
    detailsButton: {
        flex: 1,
        borderRadius: 10,
        borderColor: '#667eea',
    },
    emptyState: {
        marginHorizontal: 16,
        marginBottom: 30,
        borderRadius: 20,
        overflow: 'hidden',
    },
    emptyStateGradient: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
        paddingHorizontal: 20,
    },
    emptyStateText: {
        fontSize: 18,
        fontWeight: '500',
        color: '#333',
        marginTop: 16,
    },
    emptyStateSubtext: {
        fontSize: 14,
        color: '#666',
        marginTop: 8,
        textAlign: 'center',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderRadius: 24,
        width: '90%',
        maxHeight: '85%',
        overflow: 'hidden',
    },
    submissionModal: {
        width: '90%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        flex: 1,
    },
    closeButton: {
        padding: 4,
    },
    modalBody: {
        padding: 20,
        maxHeight: 450,
    },
    modalSection: {
        marginBottom: 20,
    },
    modalSectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
    },
    modalText: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
    },
    detailText: {
        fontSize: 14,
        color: '#666',
    },
    modalAttachment: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    modalAttachmentInfo: {
        flex: 1,
    },
    modalAttachmentName: {
        fontSize: 13,
        color: '#333',
    },
    modalAttachmentSize: {
        fontSize: 10,
        color: '#999',
        marginTop: 2,
    },
    modalFooter: {
        flexDirection: 'row',
        padding: 20,
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    modalSubmitButton: {
        flex: 1,
        borderRadius: 10,
    },
    submissionInfo: {
        alignItems: 'center',
        marginBottom: 20,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    submissionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
    },
    submissionSubject: {
        fontSize: 14,
        color: '#667eea',
        marginTop: 4,
    },
    filePickerContainer: {
        marginBottom: 20,
    },
    filePickerLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
        marginBottom: 12,
    },
    filePickerButtons: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 16,
    },
    filePickerButton: {
        flex: 1,
        overflow: 'hidden',
        borderRadius: 12,
    },
    filePickerGradient: {
        alignItems: 'center',
        padding: 20,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderStyle: 'dashed',
    },
    filePickerText: {
        fontSize: 12,
        color: '#667eea',
        marginTop: 8,
    },
    selectedFile: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 12,
        backgroundColor: '#f0fdf4',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#d1fae5',
    },
    selectedFileInfo: {
        flex: 1,
    },
    selectedFileName: {
        fontSize: 13,
        color: '#333',
    },
    selectedFileSize: {
        fontSize: 10,
        color: '#999',
        marginTop: 2,
    },
    remarksContainer: {
        marginBottom: 20,
    },
    remarksLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
        marginBottom: 8,
    },
    remarksInput: {
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderRadius: 12,
        padding: 12,
        fontSize: 14,
        color: '#333',
        minHeight: 100,
        textAlignVertical: 'top',
    },
    cancelButton: {
        flex: 1,
        borderRadius: 10,
        borderColor: '#ef4444',
    },
    submitFinalButton: {
        flex: 1,
        borderRadius: 10,
    },
});

export default AssignmentsScreen;