import AppLayout from '@/components/app-layout';
import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import { type BreadcrumbItem, type Room, type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Building, CheckCircle, Users, Plus, Eye, CalendarPlus } from 'lucide-react';

interface RoomsIndexProps extends SharedData {
    rooms: {
        data: Room[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    [key: string]: unknown;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Rooms', href: '/rooms' },
];

export default function RoomsIndex({ rooms }: RoomsIndexProps) {
    const { auth } = usePage<SharedData>().props;
    const isAdmin = auth.user.role === 'admin';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Rooms" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Rooms 🏢</h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Browse and manage meeting rooms
                        </p>
                    </div>
                    {isAdmin && (
                        <Link href={route('rooms.create')}>
                            <Button className="gap-2">
                                <Icon iconNode={Plus} className="h-4 w-4" />
                                Add Room
                            </Button>
                        </Link>
                    )}
                </div>

                {/* Stats */}
                <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                <Icon iconNode={Building} className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Rooms</p>
                                <p className="text-xl font-bold text-gray-900 dark:text-white">{rooms.total}</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                <Icon iconNode={CheckCircle} className="h-5 w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active</p>
                                <p className="text-xl font-bold text-gray-900 dark:text-white">
                                    {rooms.data.filter(room => room.is_active).length}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900">
                                <Icon iconNode={Users} className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Capacity</p>
                                <p className="text-xl font-bold text-gray-900 dark:text-white">
                                    {rooms.data.reduce((sum, room) => sum + room.capacity, 0)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Rooms Grid */}
                <div className="rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <div className="border-b border-gray-200 p-6 dark:border-gray-800">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">All Rooms</h2>
                    </div>
                    <div className="p-6">
                        {rooms.data.length === 0 ? (
                            <div className="text-center py-12">
                                <Icon iconNode={Building} className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No rooms yet</h3>
                                <p className="text-gray-500 dark:text-gray-400 mb-4">
                                    {isAdmin ? 'Start by adding your first room' : 'Rooms will appear here once admins add them'}
                                </p>
                                {isAdmin && (
                                    <Link href={route('rooms.create')}>
                                        <Button className="gap-2">
                                            <Icon iconNode={Plus} className="h-4 w-4" />
                                            Add First Room
                                        </Button>
                                    </Link>
                                )}
                            </div>
                        ) : (
                            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {rooms.data.map((room) => (
                                    <div
                                        key={room.id}
                                        className={`rounded-lg border p-6 transition-all hover:shadow-md ${
                                            room.is_active
                                                ? 'border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800'
                                                : 'border-gray-200 bg-gray-50 opacity-75 dark:border-gray-700 dark:bg-gray-900'
                                        }`}
                                    >
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`rounded-lg p-2 ${
                                                    room.is_active 
                                                        ? 'bg-blue-100 dark:bg-blue-900' 
                                                        : 'bg-gray-100 dark:bg-gray-800'
                                                }`}>
                                                    <Icon 
                                                        iconNode={Building}
                                                        className={`h-6 w-6 ${
                                                            room.is_active 
                                                                ? 'text-blue-600 dark:text-blue-400' 
                                                                : 'text-gray-400'
                                                        }`} 
                                                    />
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-gray-900 dark:text-white">{room.name}</h3>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">{room.location}</p>
                                                </div>
                                            </div>
                                            <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                                                room.is_active
                                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                                            }`}>
                                                {room.is_active ? 'Active' : 'Inactive'}
                                            </span>
                                        </div>

                                        {room.description && (
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                                                {room.description}
                                            </p>
                                        )}

                                        <div className="flex items-center gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                                            <div className="flex items-center gap-1">
                                                <Icon iconNode={Users} className="h-4 w-4" />
                                                <span>{room.capacity} people</span>
                                            </div>
                                        </div>

                                        {room.facilities && room.facilities.length > 0 && (
                                            <div className="mb-4">
                                                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Facilities:</p>
                                                <div className="flex flex-wrap gap-1">
                                                    {room.facilities.slice(0, 3).map((facility, index) => (
                                                        <span
                                                            key={index}
                                                            className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                                                        >
                                                            {facility}
                                                        </span>
                                                    ))}
                                                    {room.facilities.length > 3 && (
                                                        <span className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                                                            +{room.facilities.length - 3} more
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        <div className="flex items-center justify-between">
                                            <Link href={route('rooms.show', room.id)}>
                                                <Button variant="outline" size="sm" className="gap-2">
                                                    <Icon iconNode={Eye} className="h-4 w-4" />
                                                    View Details
                                                </Button>
                                            </Link>
                                            {room.is_active && (
                                                <Link href={route('bookings.create', { room_id: room.id })}>
                                                    <Button size="sm" className="gap-2">
                                                        <Icon iconNode={CalendarPlus} className="h-4 w-4" />
                                                        Book
                                                    </Button>
                                                </Link>
                                            )}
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