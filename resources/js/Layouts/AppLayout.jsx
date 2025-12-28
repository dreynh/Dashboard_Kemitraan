import React from "react";
import { Link } from "@inertiajs/react";

export default function AppLayout({ children }) {
    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-md">
                <div className="p-4 text-xl font-bold text-blue-600">
                    Mitra Dashboard
                </div>
                <nav className="mt-6">
                    <Link
                        href="/dashboard"
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-200"
                    >
                        Dashboard
                    </Link>
                    <Link
                        href="/input"
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-200"
                    >
                        Input Data
                    </Link>
                </nav>
            </aside>

            {/* Main content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <header className="bg-white shadow px-6 py-4">
                    <h1 className="text-lg font-semibold text-gray-800">
                        Dashboard Mitra
                    </h1>
                </header>

                {/* Content */}
                <main className="flex-1 p-6">{children}</main>
            </div>
        </div>
    );
}
