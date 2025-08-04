import AppLayout from '@/components/app-layout';
import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import { type BreadcrumbItem, type Booking, type SharedData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { 
    Calendar, 
    Clock, 
    CheckCircle, 
    XCircle, 
    CalendarPlus, 
    CalendarX, 
    Building, 
    MapPin, 
    User, 
    ExternalLink, 
    Check, 
    X 
} from 'lucide-react';

interface BookingsIndexProps extends SharedData {
    bookings: {
        data: Booking[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    [key: string]: unknown;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Bookings', href: '/bookings' },
];

export default function BookingsIndex({ bookings }: BookingsIndexProps) {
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
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const handleApprove = (bookingId: number) => {
        router.post(route('bookings.approve', bookingId), {}, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleReject = (bookingId: number, adminNotes: string) => {
        router.delete(route('bookings.reject', bookingId), {
            data: { admin_notes: adminNotes },
            preserveState: true,
            preserveScroll: true,
        });
    };

    const groupedBookings = bookings.data.reduce((acc, booking) => {
        if (!acc[booking.status]) {
            acc[booking.status] = [];
        }
        acc[booking.status].push(booking);
        return acc;
    }, {} as Record<string, Booking[]>);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Bookings" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            {isAdmin ? 'All Bookings' : 'My Bookings'} 📋
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            {isAdmin ? 'Manage and approve room booking requests' : 'View and manage your room reservations'}
                        </p>
                    </div>
                    <Link href={route('bookings.create')}>
                        <Button className="gap-2">
                            <Icon iconNode={CalendarPlus} className="h-4 w-4" />
                            Book Room
                        </Button>
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                <Icon iconNode={Calendar} className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total</p>
                                <p className="text-xl font-bold text-gray-900 dark:text-white">{bookings.total}</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900">
                                <Icon iconNode={Clock} className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                                <p className="text-xl font-bold text-gray-900 dark:text-white">
                                    {groupedBookings.pending?.length || 0}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                <Icon iconNode={CheckCircle} className="h-5 w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Approved</p>
                                <p className="text-xl font-bold text-gray-900 dark:text-white">
                                    {groupedBookings.approved?.length || 0}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-red-100 p-2 dark:bg-red-900">
                                <Icon iconNode={XCircle} className="h-5 w-5 text-red-600 dark:text-red-400" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Rejected</p>
                                <p className="text-xl font-bold text-gray-900 dark:text-white">
                                    {groupedBookings.rejected?.length || 0}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bookings List */}
                <div className="rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <div className="border-b border-gray-200 p-6 dark:border-gray-800">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {isAdmin && groupedBookings.pending?.length > 0 && (
                                <span className="mr-2 inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                                    {groupedBookings.pending.length} pending approval
                                </span>
                            )}
                            All Bookings
                        </h2>
                    </div>
                    <div className="p-6">
                        {bookings.data.length === 0 ? (
                            <div className="text-center py-12">
                                <Icon iconNode={CalendarX} className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No bookings yet</h3>
                                <p className="text-gray-500 dark:text-gray-400 mb-4">
                                    {isAdmin 
                                        ? 'Booking requests will appear here once users start making reservations'
                                        : 'Start by booking your first room'
                                    }
                                </p>
                                <Link href={route('bookings.create')}>
                                    <Button className="gap-2">
                                        <Icon iconNode={CalendarPlus} className="h-4 w-4" />
                                        Book Your First Room
                                    </Button>
                                </Link>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {bookings.data.map((booking) => (
                                    <div key={booking.id} className="rounded-lg border border-gray-100 p-6 transition-all hover:shadow-md dark:border-gray-800">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start gap-4">
                                                <div className="rounded-lg bg-blue-100 p-3 dark:bg-blue-900">
                                                    <Icon iconNode={Building} className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                                            {booking.room?.name}
                                                        </h3>
                                                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadge(booking.status)}`}>
                                                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                                        </span>
                                                    </div>
                                                    <div className="grid gap-2 text-sm text-gray-600 dark:text-gray-400 md:grid-cols-2">
                                                        <div className="flex items-center gap-2">
                                                            <Icon iconNode={Calendar} className="h-4 w-4" />
                                                            <span>{formatDate(booking.booking_date)}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Icon iconNode={Clock} className="h-4 w-4" />
                                                            <span>{formatTime(booking.start_time)} - {formatTime(booking.end_time)}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Icon iconNode={MapPin} className="h-4 w-4" />
                                                            <span>{booking.room?.location}</span>
                                                        </div>
                                                        {isAdmin && booking.user && (
                                                            <div className="flex items-center gap-2">
                                                                <Icon iconNode={User} className="h-4 w-4" />
                                                                <span>{booking.user.name}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                    {booking.purpose && (
                                                        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                                                            <strong>Purpose:</strong> {booking.purpose}
                                                        </p>
                                                    )}
                                                    {booking.admin_notes && (
                                                        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                                                            <strong>Admin Notes:</strong> {booking.admin_notes}
                                                        </p>
                                                    )}
                                                    {booking.approver && (
                                                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                                            {booking.status === 'approved' ? 'Approved' : 'Reviewed'} by {booking.approver.name}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {isAdmin && booking.status === 'pending' && (
                                                    <>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            className="gap-2 text-green-700 border-green-300 hover:bg-green-50 dark:text-green-400 dark:border-green-800 dark:hover:bg-green-900/20"
                                                            onClick={() => handleApprove(booking.id)}
                                                        >
                                                            <Icon iconNode={Check} className="h-4 w-4" />
                                                            Approve
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            className="gap-2 text-red-700 border-red-300 hover:bg-red-50 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-900/20"
                                                            onClick={() => {
                                                                const notes = prompt('Reason for rejection:');
                                                                if (notes) handleReject(booking.id, notes);
                                                            }}
                                                        >
                                                            <Icon iconNode={X} className="h-4 w-4" />
                                                            Reject
                                                        </Button>
                                                    </>
                                                )}
                                                <Link href={route('bookings.show', booking.id)}>
                                                    <Button variant="ghost" size="sm" className="gap-2">
                                                        <Icon iconNode={ExternalLink} className="h-4 w-4" />
                                                        View
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}