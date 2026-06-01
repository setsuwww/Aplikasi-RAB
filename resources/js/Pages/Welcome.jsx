import React from "react";
import { Head, Link } from "@inertiajs/react";
import Button from "@/Components/UI/Button";

export default function Welcome({ auth }) {
    return (
        <div className="min-h-screen bg-[#FAFAFA] text-stone-900 font-sans selection:bg-stone-200">
            <Head title="Enterprise Resource Allocation" />

            <nav className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-lg leading-none">
                            R
                        </span>
                    </div>
                    <span className="text-sm font-bold tracking-tight uppercase">
                        RAB System
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    {auth.user ? (
                        <Link href={route("dashboard")}>
                            <Button>Open Console</Button>
                        </Link>
                    ) : (
                        <>
                            <Link href={route("login")}>
                                <Button variant="ghost">Sign In</Button>
                            </Link>
                            <Link href={route("register")}>
                                <Button>Request Access</Button>
                            </Link>
                        </>
                    )}
                </div>
            </nav>

            <main className="max-w-4xl mx-auto px-6 pt-32 pb-24 text-center">
                <span className="inline-block px-3 py-1 bg-stone-100 border border-stone-200 rounded-full text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-8">
                    Production Grade Platform
                </span>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-stone-900 mb-8 leading-[1.1]">
                    Professional Budget <br className="hidden md:block" />{" "}
                    Planning & Execution.
                </h1>

                <p className="text-lg md:text-xl text-stone-500 font-medium mb-12 max-w-2xl mx-auto leading-relaxed">
                    A minimalist, enterprise-grade system for managing
                    resources, tracking disbursements, and monitoring
                    organizational performance in real-time.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    {auth.user ? (
                        <Link href={route("dashboard")}>
                            <Button className="h-12 px-8 text-base">
                                Enter Dashboard
                            </Button>
                        </Link>
                    ) : (
                        <Link href={route("login")}>
                            <Button className="h-12 px-8 text-base">
                                Initialize Session
                            </Button>
                        </Link>
                    )}
                    <a
                        href="https://github.com/laravel/laravel"
                        target="_blank"
                    >
                        <Button
                            variant="secondary"
                            className="h-12 px-8 text-base"
                        >
                            Documentation
                        </Button>
                    </a>
                </div>
            </main>

            <section className="max-w-[1440px] mx-auto px-6 py-24 border-t border-stone-100">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="space-y-4">
                        <div className="w-10 h-10 bg-stone-50 border border-stone-100 rounded-lg flex items-center justify-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-5 h-5 text-stone-900"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
                                />
                            </svg>
                        </div>
                        <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest">
                            Modular Planning
                        </h3>
                        <p className="text-sm text-stone-500 font-medium leading-relaxed">
                            Define granular categories and periods to maintain
                            precise control over every operational dollar.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <div className="w-10 h-10 bg-stone-50 border border-stone-100 rounded-lg flex items-center justify-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-5 h-5 text-stone-900"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z"
                                />
                            </svg>
                        </div>
                        <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest">
                            Live Monitoring
                        </h3>
                        <p className="text-sm text-stone-500 font-medium leading-relaxed">
                            Compare planned versus actual spending with
                            automated utilization indicators and status alerts.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <div className="w-10 h-10 bg-stone-50 border border-stone-100 rounded-lg flex items-center justify-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-5 h-5 text-stone-900"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                                />
                            </svg>
                        </div>
                        <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest">
                            Financial Auditing
                        </h3>
                        <p className="text-sm text-stone-500 font-medium leading-relaxed">
                            Generate comprehensive reports in PDF and Excel
                            formats with full cryptographic integrity and audit
                            trails.
                        </p>
                    </div>
                </div>
            </section>

            <footer className="max-w-[1440px] mx-auto px-6 py-12 border-t border-stone-100 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.2em]">
                    &copy; 2026 RAB SYSTEM ARCHITECTURE. ALL RIGHTS RESERVED.
                </p>
                <div className="flex items-center gap-8">
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                        Security Protocol v2.4
                    </span>
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                        System Latency: 14ms
                    </span>
                </div>
            </footer>
        </div>
    );
}
