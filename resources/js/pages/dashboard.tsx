import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import AppLayout from '@/components/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { 
    Building, 
    CheckCircle, 
    Clock, 
    CalendarCheck, 
    Calendar,
    Plus,
    CalendarPlus,
    ExternalLink,
    CalendarX,
    Zap,
    Info
} from 'lucide-react';

interface DashboardProps extends SharedData {
    stats: {
        total_rooms?: number;
        active_rooms?: number;
        pending_bookings?: number;
        today_bookings?: number;
        my_bookings?: number;
        approved_bookings?: number;
        upcoming_bookings?: number;
    };
    recentBookings: Array<{
        id: number;
        booking_date: string;
        start_time: string;
        end_time: string;
        status: string;
        purpose: string | null;
        user?: {
            id: number;
            name: string;
        };
        room: {
            id: number;
            name: string;
            location: string;
        };
        approver?: {
            id: number;
            name: string;
        };
    }>;
    [key: string]: unknown;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard({ stats, recentBookings }: DashboardProps) {
    const { auth } = usePage<SharedData>().props;
    const isAdmin = auth.user.role === 'admin';

    const getStatusBadge = (status: string) => {
        const styles = {
            pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
            approved: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
            rejected: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
        };
        return styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    };

    const formatTime = (time: string) => {
        return new Date(`1970-01-01T${time}`).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
    };

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Welcome Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Welcome back, {auth.user.name.split(' ')[0]}! 👋
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            {isAdmin ? 'Manage rooms and approve bookings' : 'Book rooms and manage your reservations'}
                        </p>
                    </div>
                    <div className="flex gap-3">
                        {isAdmin && (
                            <Link href={route('rooms.create')}>
                                <Button className="gap-2">
                                    <Icon iconNode={Plus} className="h-4 w-4" />
                                    Add Room
                                </Button>
                            </Link>
                        )}
                        <Link href={route('bookings.create')}>
                            <Button variant="outline" className="gap-2">
                                <Icon iconNode={CalendarPlus} className="h-4 w-4" />
                                Book Room
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {isAdmin ? (
                        <>
                            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                        <Icon iconNode={Building} className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Rooms</p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total_rooms || 0}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                        <Icon iconNode={CheckCircle} className="h-6 w-6 text-green-600 dark:text-green-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Rooms</p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.active_rooms || 0}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900">
                                        <Icon iconNode={Clock} className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Approvals</p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.pending_bookings || 0}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900">
                                        <Icon iconNode={CalendarCheck} className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Today's Bookings</p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.today_bookings || 0}</p>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                        <Icon iconNode={Calendar} className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">My Bookings</p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.my_bookings || 0}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900">
                                        <Icon iconNode={Clock} className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.pending_bookings || 0}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                        <Icon iconNode={CheckCircle} className="h-6 w-6 text-green-600 dark:text-green-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Approved</p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.approved_bookings || 0}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900">
                                        <Icon iconNode={CalendarCheck} className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Upcoming</p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.upcoming_bookings || 0}</p>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Recent Bookings */}
                <div className="rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <div className="flex items-center justify-between border-b border-gray-200 p-6 dark:border-gray-800">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Bookings</h2>
                        <Link href={route('bookings.index')}>
                            <Button variant="outline" size="sm" className="gap-2">
                                <Icon iconNode={ExternalLink} className="h-4 w-4" />
                                View All
                            </Button>
                        </Link>
                    </div>
                    <div className="p-6">
                        {recentBookings.length === 0 ? (
                            <div className="text-center py-8">
                                <Icon iconNode={CalendarX} className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                                <p className="text-gray-500 dark:text-gray-400">No bookings yet</p>
                                <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                                    {isAdmin ? 'Bookings will appear here once users start making reservations' : 'Start by booking your first room'}
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {recentBookings.map((booking) => (
                                    <div key={booking.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 dark:border-gray-800">
                                        <div className="flex items-center gap-4">
                                            <div className="rounded-lg bg-gray-100 p-2 dark:bg-gray-800">
                                                <Icon iconNode={Building} className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                                            </div>
                                            <div>
                                                <h3 className="font-medium text-gray-900 dark:text-white">{booking.room.name}</h3>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    {formatDate(booking.booking_date)} • {formatTime(booking.start_time)} - {formatTime(booking.end_time)}
                                                </p>
                                                {isAdmin && booking.user && (
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">Booked by {booking.user.name}</p>
                                                )}
                                                {booking.purpose && (
                                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{booking.purpose}</p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadge(booking.status)}`}>
                                                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                            </span>
                                            <Link href={route('bookings.show', booking.id)}>
                                                <Button variant="ghost" size="sm">
                                                    <Icon iconNode={ExternalLink} className="h-4 w-4" />
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center gap-3 mb-4">
                            <Icon iconNode={Zap} className="h-6 w-6 text-yellow-500" />
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Actions</h3>
                        </div>
                        <div className="space-y-3">
                            <Link href={route('bookings.create')} className="block">
                                <Button variant="outline" className="w-full justify-start gap-2">
                                    <Icon iconNode={CalendarPlus} className="h-4 w-4" />
                                    Book a Room
                                </Button>
                            </Link>
                            <Link href={route('rooms.index')} className="block">
                                <Button variant="outline" className="w-full justify-start gap-2">
                                    <Icon iconNode={Building} className="h-4 w-4" />
                                    Browse Rooms
                                </Button>
                            </Link>
                            {isAdmin && (
                                <Link href={route('rooms.create')} className="block">
                                    <Button variant="outline" className="w-full justify-start gap-2">
                                        <Icon iconNode={Plus} className="h-4 w-4" />
                                        Add New Room
                                    </Button>
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center gap-3 mb-4">
                            <Icon iconNode={Info} className="h-6 w-6 text-blue-500" />
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">How it Works</h3>
                        </div>
                        <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                            <div className="flex items-start gap-2">
                                <span className="font-medium text-blue-600 dark:text-blue-400">1.</span>
                                <span>Browse available rooms and check their facilities</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <span className="font-medium text-blue-600 dark:text-blue-400">2.</span>
                                <span>Select date, time, and submit your booking request</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <span className="font-medium text-blue-600 dark:text-blue-400">3.</span>
                                <span>Wait for admin approval - you'll be notified of the status</span>
                            </div>
                            {isAdmin && (
                                <div className="flex items-start gap-2">
                                    <span className="font-medium text-blue-600 dark:text-blue-400">Admin:</span>
                                    <span>Review and approve/reject booking requests</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}