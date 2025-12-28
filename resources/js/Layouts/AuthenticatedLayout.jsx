import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';

export default function AuthenticatedLayout({ children, header }) {
    const user = usePage().props.auth.user;
    const [showingMobileMenu, setShowingMobileMenu] = useState(false);

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar with Updated Design */}
            <aside className="w-64 bg-gradient-to-b from-red-800 to-red-600 text-white min-h-screen flex flex-col shadow-lg">
                <div className="p-6 text-2xl font-extrabold border-b border-red-500 flex items-center gap-3">
                    <ApplicationLogo className="w-8 h-8" />
                    Yakes Telkom
                </div>
                <nav className="flex-1 p-5 space-y-3">
                    <Link href="/dashboard" className="flex items-center gap-2 py-2.5 px-4 text-base font-medium hover:bg-red-500 hover:scale-105 rounded-lg transition-all duration-200">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3M5 10h14" />
                        </svg>
                        Dashboard
                    </Link>
                    <Link href={route('monitoring.index')} className="flex items-center gap-2 py-2.5 px-4 text-base font-medium hover:bg-red-500 hover:scale-105 rounded-lg transition-all duration-200">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2M9 19" />
                        </svg>
                        Monitoring
                    </Link>
                    <div className="mt-6">
                        <p className="text-sm font-bold text-red-200 mb-3">MITRA</p>
                        <Link href="/rumah-sakit" className="flex items-center gap-2 py-2.5 px-4 text-base font-medium hover:bg-red-500 hover:scale-105 rounded-lg transition-all duration-200">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            Rumah Sakit
                        </Link>
                        <Link href="/tpku" className="flex items-center gap-2 py-2.5 px-4 text-base font-medium hover:bg-red-500 hover:scale-105 rounded-lg transition-all duration-200">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1h3.5a2 2 0 012 2v11m-6 4h6m-3-3v6" />
                            </svg>
                            TPKU
                        </Link>
                        <Link href="/klinik-utama" className="flex items-center gap-2 py-2.5 px-4 text-base font-medium hover:bg-red-500 hover:scale-105 rounded-lg transition-all duration-200">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
                            </svg>
                            Klinik Utama
                        </Link>
                        <Link href="/apotek" className="flex items-center gap-2 py-2.5 px-4 text-base font-medium hover:bg-red-500 hover:scale-105 rounded-lg transition-all duration-200">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Apotek
                        </Link>
                        <Link href="/laboratorium" className="flex items-center gap-2 py-2.5 px-4 text-base font-medium hover:bg-red-500 hover:scale-105 rounded-lg transition-all duration-200">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a8 8 0 01-8 8m8-8a8 8 0 00-8-8m8 8h4m-4 4h4m-4-8V3m0 16v2" />
                            </svg>
                            Laboratorium
                        </Link>
                        <Link href="/homecare" className="flex items-center gap-2 py-2.5 px-4 text-base font-medium hover:bg-red-500 hover:scale-105 rounded-lg transition-all duration-200">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10H3v11h18V10h-1" />
                            </svg>
                            Homecare
                        </Link>
                        <Link href="#" className="flex items-center gap-2 py-2.5 px-4 text-base font-medium hover:bg-red-500 hover:scale-105 rounded-lg transition-all duration-200">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            Optik
                        </Link>
                        <Link href="#" className="flex items-center gap-2 py-2.5 px-4 text-base font-medium hover:bg-red-500 hover:scale-105 rounded-lg transition-all duration-200">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            Teknisi Gigi
                        </Link>
                    </div>
                </nav>
            </aside>

            {/* Main content */}
            <div className="flex-1 flex flex-col">
                {/* Topbar */}
                <header className="bg-white shadow p-4 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-red-700">{header}</h2>
                    <div className="flex items-center space-x-4">
                        <Dropdown>
                            <Dropdown.Trigger>
                                <button className="inline-flex items-center px-3 py-2 bg-white rounded-md border border-transparent text-sm font-medium text-gray-500 hover:text-gray-700">
                                    {user.name}
                                    <svg
                                        className="ml-2 h-4 w-4"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </button>
                            </Dropdown.Trigger>
                            <Dropdown.Content>
                                <Dropdown.Link href={route('profile.edit')}>Profile</Dropdown.Link>
                                <Dropdown.Link href={route('logout')} method="post" as="button">
                                    Log Out
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </header>

                {/* Page content */}
                <main className="p-6 flex-1">{children}</main>
            </div>

            {/* Mobile menu */}
            <div
                className={`fixed inset-0 z-50 bg-black bg-opacity-25 transition-transform md:hidden ${
                    showingMobileMenu ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="bg-red-700 w-64 min-h-full p-6">
                    <button
                        onClick={() => setShowingMobileMenu(false)}
                        className="text-white mb-4"
                    >
                        Close
                    </button>
                    <nav className="space-y-2">
                        <NavLink href={route('dashboard')} active={route().current('dashboard')}>
                            Dashboard
                        </NavLink>
                        <div className="mt-4">
                            <p className="text-sm font-semibold mb-2">MITRA</p>
                            <NavLink href="/rumah-sakit">Rumah Sakit</NavLink>
                            <NavLink href="/tpku">TPKU</NavLink>
                            <NavLink href="/klinik-utama">Klinik Utama</NavLink>
                            <NavLink href="/apotek">Apotek</NavLink>
                            <NavLink href="/laboratorium">Laboratorium</NavLink>
                        </div>
                    </nav>
                </div>
            </div>
        </div>
    );
}
