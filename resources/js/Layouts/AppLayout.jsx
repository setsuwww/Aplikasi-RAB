import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import Button from '@/Components/UI/Button';

export default function AppLayout({ children }) {
    const { auth } = usePage().props;
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navigation = [
        { name: 'Dashboard', href: route('dashboard'), active: route().current('dashboard') },
        { name: 'Periods', href: route('budget-periods.index'), active: route().current('budget-periods.*') },
        { name: 'Categories', href: route('budget-categories.index'), active: route().current('budget-categories.*') },
        { name: 'Plans (RAB)', href: route('budget-plans.index'), active: route().current('budget-plans.*') },
        { name: 'Expenses', href: route('expenses.index'), active: route().current('expenses.*') },
        { name: 'Monitoring', href: route('monitoring'), active: route().current('monitoring') },
        { name: 'Reports', href: route('reports.index'), active: route().current('reports.*') },
    ];

    return (
        <div className="min-h-screen bg-[#FAFAFA] text-stone-900 font-sans selection:bg-stone-200">
            {/* Top Navigation */}
            <nav className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-stone-200">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center gap-8">
                            <Link href="/" className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-lg leading-none">R</span>
                                </div>
                                <span className="text-sm font-bold tracking-tight uppercase">RAB System</span>
                            </Link>

                            <div className="hidden lg:flex items-center gap-1">
                                {navigation.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={`px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${
                                            item.active
                                            ? 'text-stone-900 bg-stone-100 rounded-md'
                                            : 'text-stone-500 hover:text-stone-900'
                                        }`}
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="hidden md:flex items-center gap-3 pr-4 border-r border-stone-200">
                                <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">
                                    {auth.user.name}
                                </span>
                            </div>

                            <Link href={route('logout')} method="post" as="button">
                                <Button variant="ghost" className="text-stone-500 hover:text-red-600 !px-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                                    </svg>
                                </Button>
                            </Link>

                            <button
                                className="lg:hidden p-2 text-stone-500 hover:bg-stone-100 rounded-md"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden bg-white border-b border-stone-200 py-4 px-4 space-y-1">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`block px-3 py-2 text-base font-medium ${
                                    item.active
                                    ? 'text-stone-900 bg-stone-50'
                                    : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'
                                }`}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                )}
            </nav>

            {/* Main Content */}
            <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
                {children}
            </main>

            {/* Simple Footer */}
            <footer className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-stone-100">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs font-medium text-stone-400 uppercase tracking-widest">
                        &copy; 2026 RAB Management System
                    </p>
                    <div className="flex items-center gap-6">
                        <span className="text-[10px] font-bold text-stone-300 uppercase tracking-tighter">Enterprise Grade</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                        <span className="text-[10px] font-bold text-stone-300 uppercase tracking-tighter">System Online</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
