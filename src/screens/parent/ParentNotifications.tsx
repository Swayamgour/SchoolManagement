// src/screens/parent/ParentNotifications.tsx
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
import { Card, Badge, IconButton } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import moment from 'moment';

const { width } = Dimensions.get('window');

const ParentNotifications = () => {
    const [refreshing, setRefreshing] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [filter, setFilter] = useState('all'); // all, alerts, updates, reminders
    const [animatedValue] = useState(new Animated.Value(0));

    useEffect(() => {
        fetchNotifications();
        animateStats();
    }, []);

    const animateStats = () => {
        Animated.spring(animatedValue, {
            toValue: 1,
            friction: 3,
            useNativeDriver: true,
        }).start();
    };

    const fetchNotifications = async () => {
        // Simulate API call
        setTimeout(() => {
            const mockNotifications: any = [
                {
                    id: '1',
                    title: '⚠️ Attendance Alert',
                    message: 'Your child Rahul Sharma was marked ABSENT today (Jan 20, 2024)',
                    type: 'alert',
                    category: 'attendance',
                    time: '2024-01-20T09:15:00',
                    read: false,
                    priority: 'high',
                    icon: 'account-alert',
                    color: '#ef4444',
                    action: 'View Details',
                },
                {
                    id: '2',
                    title: '📝 Assignment Reminder',
                    message: 'Mathematics assignment submission deadline is tomorrow (Jan 25, 2024)',
                    type: 'reminder',
                    category: 'assignment',
                    time: '2024-01-24T08:00:00',
                    read: false,
                    priority: 'medium',
                    icon: 'book-alert',
                    color: '#f59e0b',
                    action: 'View Assignment',
                },
                {
                    id: '3',
                    title: '📊 Performance Update',
                    message: 'Rahul scored 92% in English exam - Excellent performance!',
                    type: 'update',
                    category: 'performance',
                    time: '2024-01-23T14:30:00',
                    read: true,
                    priority: 'low',
                    icon: 'chart-line',
                    color: '#10b981',
                    action: 'View Results',
                },
                {
                    id: '4',
                    title: '💰 Fee Payment Reminder',
                    message: 'School fee payment for February is due by Jan 30, 2024',
                    type: 'reminder',
                    category: 'fee',
                    time: '2024-01-23T10:00:00',
                    read: false,
                    priority: 'high',
                    icon: 'cash-alert',
                    color: '#8b5cf6',
                    action: 'Pay Now',
                },
                {
                    id: '5',
                    title: '🎯 Assignment Submitted',
                    message: 'Rahul has submitted Physics lab report assignment',
                    type: 'update',
                    category: 'assignment',
                    time: '2024-01-22T16:45:00',
                    read: true,
                    priority: 'low',
                    icon: 'check-circle',
                    color: '#10b981',
                    action: 'View Submission',
                },
                {
                    id: '6',
                    title: '⚠️ Low Attendance Warning',
                    message: 'Your child\'s attendance is below 75% in Physics subject',
                    type: 'alert',
                    category: 'attendance',
                    time: '2024-01-22T11:20:00',
                    read: false,
                    priority: 'high',
                    icon: 'alert-circle',
                    color: '#ef4444',
                    action: 'View Details',
                },
                {
                    id: '7',
                    title: '📅 Parent-Teacher Meeting',
                    message: 'Parent-Teacher meeting scheduled on Feb 1, 2024 at 10:00 AM',
                    type: 'reminder',
                    category: 'event',
                    time: '2024-01-21T09:00:00',
                    read: true,
                    priority: 'medium',
                    icon: 'calendar',
                    color: '#667eea',
                    action: 'Add to Calendar',
                },
                {
                    id: '8',
                    title: '🏆 Achievement',
                    message: 'Rahul won 1st prize in Mathematics Olympiad!',
                    type: 'update',
                    category: 'achievement',
                    time: '2024-01-20T15:30:00',
                    read: true,
                    priority: 'low',
                    icon: 'trophy',
                    color: '#f59e0b',
                    action: 'View Certificate',
                },
            ];
            setNotifications(mockNotifications);
        }, 1000);
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchNotifications();
        setRefreshing(false);
    };

    const markAsRead = (id: string) => {
        setNotifications((prev: any) =>
            prev.map((notif: any) =>
                notif.id === id ? { ...notif, read: true } : notif
            )
        );
    };

    const markAllAsRead = () => {
        setNotifications((prev: any) =>
            prev.map((notif: any) => ({ ...notif, read: true }))
        );
    };

    const deleteNotification = (id: string) => {
        setNotifications((prev: any) => prev.filter((notif: any) => notif.id !== id));
    };

    const getFilteredNotifications = () => {
        if (filter === 'all') return notifications;
        if (filter === 'unread') return notifications.filter((n: any) => !n.read);
        return notifications.filter((n: any) => n.type === filter);
    };

    const getUnreadCount = () => {
        return notifications.filter((n: any) => !n.read).length;
    };

    const formatTime = (time: string) => {
        const now = moment();
        const notifTime = moment(time);
        const diffHours = now.diff(notifTime, 'hours');

        if (diffHours < 1) return 'Just now';
        if (diffHours < 24) return `${diffHours} hours ago`;
        return notifTime.format('MMM DD, YYYY');
    };

    const scale = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0.95, 1],
    });

    const filteredNotifications = getFilteredNotifications();
    const unreadCount = getUnreadCount();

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
                    <Icon name="bell-ring" size={50} color="rgba(255,255,255,0.1)" style={styles.pattern1} />
                    <Icon name="bell-badge" size={30} color="rgba(255,255,255,0.1)" style={styles.pattern2} />
                </View>

                <View style={styles.headerContent}>
                    <View>
                        <Text style={styles.headerTitle}>Notifications</Text>
                        <Text style={styles.headerSubtitle}>Stay updated with your child's progress</Text>
                    </View>
                    <View style={styles.badgeContainer}>
                        {unreadCount > 0 && (
                            <Badge style={styles.unreadBadge}>{unreadCount}</Badge>
                        )}
                        <Icon name="bell" size={24} color="#fff" />
                    </View>
                </View>
            </LinearGradient>

            {/* Filter Chips */}
            <View style={styles.filterContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <TouchableOpacity onPress={() => setFilter('all')}>
                        <LinearGradient
                            colors={filter === 'all' ? ['#667eea', '#764ba2'] : ['#fff', '#f8f9fa']}
                            style={[styles.filterChip, filter === 'all' && styles.activeFilterChip]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Icon name="bell" size={16} color={filter === 'all' ? '#fff' : '#666'} />
                            <Text style={[styles.filterText, filter === 'all' && styles.activeFilterText]}>All</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setFilter('unread')}>
                        <LinearGradient
                            colors={filter === 'unread' ? ['#ef4444', '#dc2626'] : ['#fff', '#f8f9fa']}
                            style={[styles.filterChip, filter === 'unread' && styles.activeFilterChip]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Icon name="email-open" size={16} color={filter === 'unread' ? '#fff' : '#ef4444'} />
                            <Text style={[styles.filterText, filter === 'unread' && styles.activeFilterText]}>Unread</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setFilter('alert')}>
                        <LinearGradient
                            colors={filter === 'alert' ? ['#ef4444', '#dc2626'] : ['#fff', '#f8f9fa']}
                            style={[styles.filterChip, filter === 'alert' && styles.activeFilterChip]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Icon name="alert" size={16} color={filter === 'alert' ? '#fff' : '#ef4444'} />
                            <Text style={[styles.filterText, filter === 'alert' && styles.activeFilterText]}>Alerts</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setFilter('update')}>
                        <LinearGradient
                            colors={filter === 'update' ? ['#10b981', '#059669'] : ['#fff', '#f8f9fa']}
                            style={[styles.filterChip, filter === 'update' && styles.activeFilterChip]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Icon name="update" size={16} color={filter === 'update' ? '#fff' : '#10b981'} />
                            <Text style={[styles.filterText, filter === 'update' && styles.activeFilterText]}>Updates</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setFilter('reminder')}>
                        <LinearGradient
                            colors={filter === 'reminder' ? ['#f59e0b', '#d97706'] : ['#fff', '#f8f9fa']}
                            style={[styles.filterChip, filter === 'reminder' && styles.activeFilterChip]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Icon name="clock" size={16} color={filter === 'reminder' ? '#fff' : '#f59e0b'} />
                            <Text style={[styles.filterText, filter === 'reminder' && styles.activeFilterText]}>Reminders</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </ScrollView>
            </View>

            {/* Mark All Read Button */}
            {unreadCount > 0 && (
                <TouchableOpacity style={styles.markAllButton} onPress={markAllAsRead}>
                    <Text style={styles.markAllText}>Mark all as read</Text>
                </TouchableOpacity>
            )}

            {/* Notifications List */}
            {filteredNotifications.length === 0 ? (
                <View style={styles.emptyState}>
                    <LinearGradient
                        colors={['#f8f9fa', '#fff']}
                        style={styles.emptyStateGradient}
                    >
                        <Icon name="bell-off" size={80} color="#ccc" />
                        <Text style={styles.emptyStateText}>No notifications</Text>
                        <Text style={styles.emptyStateSubtext}>You're all caught up!</Text>
                    </LinearGradient>
                </View>
            ) : (
                filteredNotifications.map((notification: any, index) => (
                    <Animated.View key={notification.id} style={[styles.notificationItem, { transform: [{ scale }] }]}>
                        <TouchableOpacity
                            activeOpacity={0.9}
                            onPress={() => markAsRead(notification.id)}
                            style={styles.notificationTouchable}
                        >
                            <LinearGradient
                                colors={!notification.read ? [notification.color + '15', notification.color + '05'] : ['#fff', '#f8f9fa']}
                                style={[styles.notificationGradient, !notification.read && styles.unreadGradient]}
                            >
                                <View style={[styles.notificationIcon, { backgroundColor: notification.color + '20' }]}>
                                    <Icon name={notification.icon} size={28} color={notification.color} />
                                </View>

                                <View style={styles.notificationContent}>
                                    <View style={styles.notificationHeader}>
                                        <Text style={styles.notificationTitle}>{notification.title}</Text>
                                        {!notification.read && <View style={styles.unreadDot} />}
                                    </View>
                                    <Text style={styles.notificationMessage}>{notification.message}</Text>
                                    <View style={styles.notificationFooter}>
                                        <Text style={styles.notificationTime}>
                                            {formatTime(notification.time)}
                                        </Text>
                                        {notification.action && (
                                            <TouchableOpacity style={styles.actionButton}>
                                                <Text style={[styles.actionText, { color: notification.color }]}>
                                                    {notification.action}
                                                </Text>
                                            </TouchableOpacity>
                                        )}
                                    </View>
                                </View>

                                <TouchableOpacity
                                    onPress={() => deleteNotification(notification.id)}
                                    style={styles.deleteButton}
                                >
                                    <Icon name="close" size={20} color="#ccc" />
                                </TouchableOpacity>
                            </LinearGradient>
                        </TouchableOpacity>
                    </Animated.View>
                ))
            )}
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
    },
    headerSubtitle: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 4,
    },
    badgeContainer: {
        position: 'relative',
    },
    unreadBadge: {
        position: 'absolute',
        top: -8,
        right: -12,
        backgroundColor: '#ef4444',
        fontSize: 10,
    },
    filterContainer: {
        paddingHorizontal: 16,
        marginTop: 16,
        marginBottom: 12,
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
    markAllButton: {
        alignSelf: 'flex-end',
        marginHorizontal: 16,
        marginBottom: 12,
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: '#667eea15',
        borderRadius: 15,
    },
    markAllText: {
        fontSize: 12,
        color: '#667eea',
    },
    emptyState: {
        marginHorizontal: 16,
        marginTop: 50,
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
    notificationItem: {
        marginHorizontal: 16,
        marginBottom: 12,
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 0,
    },
    notificationTouchable: {
        flex: 1,
    },
    notificationGradient: {
        flexDirection: 'row',
        padding: 16,
        gap: 12,
    },
    unreadGradient: {
        borderLeftWidth: 3,
        borderLeftColor: '#667eea',
    },
    notificationIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    notificationContent: {
        flex: 1,
    },
    notificationHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    notificationTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    unreadDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#667eea',
        marginLeft: 8,
    },
    notificationMessage: {
        fontSize: 13,
        color: '#666',
        lineHeight: 18,
        marginBottom: 8,
    },
    notificationFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    notificationTime: {
        fontSize: 11,
        color: '#999',
    },
    actionButton: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        backgroundColor: '#f0e6ff',
        borderRadius: 12,
    },
    actionText: {
        fontSize: 11,
        fontWeight: '500',
    },
    deleteButton: {
        padding: 4,
    },
});

export default ParentNotifications;