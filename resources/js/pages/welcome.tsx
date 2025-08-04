import { Icon } from '@/components/icon';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { 
    LayoutDashboard, 
    UserPlus, 
    CalendarCheck, 
    ShieldCheck, 
    Building, 
    Users, 
    LogIn, 
    Presentation 
} from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Room Booking System">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="flex min-h-screen flex-col items-center bg-[#FDFDFC] p-6 text-[#1b1b18] lg:justify-center lg:p-8 dark:bg-[#0a0a0a]">
                <header className="mb-6 w-full max-w-[335px] text-sm not-has-[nav]:hidden lg:max-w-6xl">
                    <nav className="flex items-center justify-end gap-4">
                        {auth.user ? (
                            <Link
                                href={route('dashboard')}
                                className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                            >
                                <Icon iconNode={LayoutDashboard} className="h-4 w-4" />
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="inline-block rounded-sm border border-transparent px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#19140035] dark:text-[#EDEDEC] dark:hover:border-[#3E3E3A]"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                >
                                    <Icon iconNode={UserPlus} className="h-4 w-4" />
                                    Register
                                </Link>
                            </>
                        )}
                    </nav>
                </header>
                <div className="flex w-full items-center justify-center opacity-100 transition-opacity duration-750 lg:grow starting:opacity-0">
                    <main className="flex w-full max-w-[335px] flex-col lg:max-w-6xl lg:flex-row lg:gap-12">
                        {/* Hero Section */}
                        <div className="flex-1 text-center lg:text-left">
                            <div className="mb-8">
                                <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 lg:text-6xl dark:text-white">
                                    🏢 Room Booking
                                    <span className="block text-blue-600">Made Simple</span>
                                </h1>
                                <p className="text-lg text-gray-600 lg:text-xl dark:text-gray-300">
                                    Effortlessly manage meeting rooms, conference spaces, and shared areas. 
                                    Book rooms by the hour with real-time availability and instant admin approval.
                                </p>
                            </div>

                            {/* Feature highlights */}
                            <div className="mb-8 grid gap-4 text-left sm:grid-cols-2">
                                <div className="flex items-start gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
                                        <Icon iconNode={CalendarCheck} className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">Real-time Availability</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Check room availability by hour and date</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900">
                                        <Icon iconNode={ShieldCheck} className="h-4 w-4 text-green-600 dark:text-green-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">Admin Approval</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">All bookings require admin approval</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900">
                                        <Icon iconNode={Building} className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">Room Management</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Manage facilities, capacity, and locations</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-900">
                                        <Icon iconNode={Users} className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">Role-based Access</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Separate views for admins and users</p>
                                    </div>
                                </div>
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-auto"
                                    >
                                        <Icon iconNode={LayoutDashboard} className="h-5 w-5" />
                                        Go to Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('register')}
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-auto"
                                        >
                                            <Icon iconNode={UserPlus} className="h-5 w-5" />
                                            Get Started
                                        </Link>
                                        <Link
                                            href={route('login')}
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-auto dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                        >
                                            <Icon iconNode={LogIn} className="h-5 w-5" />
                                            Sign In
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Visual mockup */}
                        <div className="mt-12 flex-1 lg:mt-0">
                            <div className="rounded-lg bg-white p-6 shadow-xl dark:bg-gray-800">
                                <div className="mb-4 flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Available Rooms</h3>
                                    <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                                        8 Active
                                    </span>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between rounded-lg border border-gray-200 p-3 dark:border-gray-700">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center dark:bg-blue-900">
                                                <Icon iconNode={Building} className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium text-gray-900 dark:text-white">Conference Room A</div>
                                                <div className="text-xs text-gray-500 dark:text-gray-400">1st Floor, East Wing • 12 people</div>
                                            </div>
                                        </div>
                                        <span className="text-xs text-green-600 dark:text-green-400">Available</span>
                                    </div>
                                    <div className="flex items-center justify-between rounded-lg border border-gray-200 p-3 dark:border-gray-700">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center dark:bg-purple-900">
                                                <Icon iconNode={Presentation} className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium text-gray-900 dark:text-white">Presentation Hall</div>
                                                <div className="text-xs text-gray-500 dark:text-gray-400">2nd Floor, West Wing • 50 people</div>
                                            </div>
                                        </div>
                                        <span className="text-xs text-orange-600 dark:text-orange-400">Booked 2-4pm</span>
                                    </div>
                                    <div className="flex items-center justify-between rounded-lg border border-gray-200 p-3 dark:border-gray-700">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center dark:bg-green-900">
                                                <Icon iconNode={Users} className="h-5 w-5 text-green-600 dark:text-green-400" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium text-gray-900 dark:text-white">Team Room B</div>
                                                <div className="text-xs text-gray-500 dark:text-gray-400">3rd Floor, Central • 8 people</div>
                                            </div>
                                        </div>
                                        <span className="text-xs text-green-600 dark:text-green-400">Available</span>
                                    </div>
                                </div>
                                <div className="mt-4 text-center">
                                    <div className="text-xs text-gray-500 dark:text-gray-400">
                                        📅 Real-time availability • ⚡ Instant booking • 👨‍💼 Admin approval required
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
                <footer className="mt-12 text-center text-sm text-[#706f6c] dark:text-[#A1A09A]">
                    Built with ❤️ by{" "}
                    <a 
                        href="https://app.build" 
                        target="_blank" 
                        className="font-medium text-[#f53003] hover:underline dark:text-[#FF4433]"
                    >
                        app.build
                    </a>
                </footer>
            </div>
        </>
    );
}