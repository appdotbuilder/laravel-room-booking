import AppLayout from '@/components/app-layout';
import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import { type BreadcrumbItem, type Room, type SharedData } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { ArrowLeft, Building, Users, CalendarCheck, Info, Loader2 } from 'lucide-react';

interface BookingsCreateProps extends SharedData {
    rooms: Room[];
    [key: string]: unknown;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Bookings', href: '/bookings' },
    { title: 'Create', href: '/bookings/create' },
];

export default function BookingsCreate({ rooms }: BookingsCreateProps) {
    const { data, setData, post, processing, errors } = useForm({
        room_id: '',
        booking_date: '',
        start_time: '',
        end_time: '',
        purpose: '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post(route('bookings.store'));
    };

    const selectedRoom = rooms.find(room => room.id.toString() === data.room_id);

    // Generate time options (8 AM to 6 PM)
    const timeOptions = [];
    for (let hour = 8; hour <= 18; hour++) {
        const time24 = `${hour.toString().padStart(2, '0')}:00`;
        const time12 = new Date(`1970-01-01T${time24}`).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
        timeOptions.push({ value: time24, label: time12 });
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Book a Room" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => router.get(route('bookings.index'))}
                        className="rounded-lg border border-gray-300 p-2 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-800"
                    >
                        <Icon iconNode={ArrowLeft} className="h-5 w-5" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Book a Room 📅</h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Select a room and time for your meeting
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Booking Form */}
                    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Booking Details</h2>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Room Selection */}
                            <div>
                                <label htmlFor="room_id" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Select Room *
                                </label>
                                <select
                                    id="room_id"
                                    value={data.room_id}
                                    onChange={(e) => setData('room_id', e.target.value)}
                                    className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white ${
                                        errors.room_id ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                                    }`}
                                    required
                                >
                                    <option value="">Choose a room...</option>
                                    {rooms.filter(room => room.is_active).map((room) => (
                                        <option key={room.id} value={room.id}>
                                            {room.name} - {room.location} (up to {room.capacity} people)
                                        </option>
                                    ))}
                                </select>
                                {errors.room_id && (
                                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.room_id}</p>
                                )}
                            </div>

                            {/* Date */}
                            <div>
                                <label htmlFor="booking_date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Date *
                                </label>
                                <input
                                    type="date"
                                    id="booking_date"
                                    value={data.booking_date}
                                    onChange={(e) => setData('booking_date', e.target.value)}
                                    min={new Date().toISOString().split('T')[0]}
                                    className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white ${
                                        errors.booking_date ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                                    }`}
                                    required
                                />
                                {errors.booking_date && (
                                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.booking_date}</p>
                                )}
                            </div>

                            {/* Time Range */}
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label htmlFor="start_time" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Start Time *
                                    </label>
                                    <select
                                        id="start_time"
                                        value={data.start_time}
                                        onChange={(e) => setData('start_time', e.target.value)}
                                        className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white ${
                                            errors.start_time ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                                        }`}
                                        required
                                    >
                                        <option value="">Select start time...</option>
                                        {timeOptions.slice(0, -1).map((time) => (
                                            <option key={time.value} value={time.value}>
                                                {time.label}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.start_time && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.start_time}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="end_time" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        End Time *
                                    </label>
                                    <select
                                        id="end_time"
                                        value={data.end_time}
                                        onChange={(e) => setData('end_time', e.target.value)}
                                        className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white ${
                                            errors.end_time ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                                        }`}
                                        required
                                    >
                                        <option value="">Select end time...</option>
                                        {timeOptions.slice(1).map((time) => (
                                            <option key={time.value} value={time.value}>
                                                {time.label}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.end_time && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.end_time}</p>
                                    )}
                                </div>
                            </div>

                            {/* Purpose */}
                            <div>
                                <label htmlFor="purpose" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Purpose (Optional)
                                </label>
                                <textarea
                                    id="purpose"
                                    value={data.purpose}
                                    onChange={(e) => setData('purpose', e.target.value)}
                                    rows={3}
                                    placeholder="Brief description of the meeting purpose..."
                                    className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white ${
                                        errors.purpose ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                                    }`}
                                />
                                {errors.purpose && (
                                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.purpose}</p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <div className="flex items-center justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => router.get(route('bookings.index'))}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700"
                                >
                                    Cancel
                                </button>
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="gap-2"
                                >
                                    {processing ? (
                                        <>
                                            <Icon iconNode={Loader2} className="h-4 w-4 animate-spin" />
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            <Icon iconNode={CalendarCheck} className="h-4 w-4" />
                                            Submit Booking Request
                                        </>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </div>

                    {/* Room Preview */}
                    <div className="space-y-6">
                        {selectedRoom && (
                            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Room Details</h3>
                                
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                            <Icon iconNode={Building} className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-gray-900 dark:text-white">{selectedRoom.name}</h4>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">{selectedRoom.location}</p>
                                        </div>
                                    </div>

                                    {selectedRoom.description && (
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {selectedRoom.description}
                                        </p>
                                    )}

                                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                                        <div className="flex items-center gap-1">
                                            <Icon iconNode={Users} className="h-4 w-4" />
                                            <span>Up to {selectedRoom.capacity} people</span>
                                        </div>
                                    </div>

                                    {selectedRoom.facilities && selectedRoom.facilities.length > 0 && (
                                        <div>
                                            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Available Facilities:</p>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedRoom.facilities.map((facility, index) => (
                                                    <span
                                                        key={index}
                                                        className="inline-flex items-center rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                                    >
                                                        {facility}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Info */}
                        <div className="rounded-lg border border-blue-200 bg-blue-50 p-6 dark:border-blue-800 dark:bg-blue-900/20">
                            <div className="flex items-start gap-3">
                                <Icon iconNode={Info} className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                                <div>
                                    <h4 className="font-medium text-blue-900 dark:text-blue-200 mb-2">Booking Process</h4>
                                    <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
                                        <li>• Your booking request will be submitted for admin approval</li>
                                        <li>• You'll receive notification once it's approved or rejected</li>
                                        <li>• You can view and edit pending bookings until they're reviewed</li>
                                        <li>• Bookings must be at least 1 hour long</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}