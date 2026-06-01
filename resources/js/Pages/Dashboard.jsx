import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Head, Link, router } from "@inertiajs/react";
import StatCard from "@/Components/UI/StatCard";
import Card from "@/Components/UI/Card";
import PageHeader from "@/Components/UI/PageHeader";
import Table from "@/Components/UI/Table";
import Badge from "@/Components/UI/Badge";
import Button from "@/Components/UI/Button";
import Select from "@/Components/UI/Select";

export default function Dashboard({ stats, periods, filters }) {
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
        }).format(amount);
    };

    const WalletIcon = (props) => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            {...props}
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 12.001l-9.412 9.413a3.351 3.351 0 01-4.738-4.738L16.262 7.262a5.026 5.026 0 017.11 7.11L13.96 23.785a6.703 6.703 0 11-9.477-9.477L14.712 4.082a8.378 8.378 0 1111.85 11.85l-10.128 10.128"
            />
        </svg>
    );

    const ChartIcon = (props) => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            {...props}
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
            />
        </svg>
    );

    return (
        <AppLayout>
            <Head title="Dashboard" />

            <PageHeader
                title="Financial Overview"
                description={`Monitoring budget performance for ${stats.activePeriod?.name || "current period"}`}
                actions={
                    <Select
                        className="w-48"
                        value={
                            filters.period_id || stats.activePeriod?.id || ""
                        }
                        onChange={(e) => {
                            router.get(
                                route("dashboard"),
                                { period_id: e.target.value },
                                { preserveState: true },
                            );
                        }}
                    >
                        {periods.map((period) => (
                            <option key={period.id} value={period.id}>
                                {period.name}
                            </option>
                        ))}
                    </Select>
                }
            />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <StatCard
                    label="Total Budget"
                    value={formatCurrency(stats.totalBudget)}
                    icon={WalletIcon}
                />
                <StatCard
                    label="Actual Expenses"
                    value={formatCurrency(stats.totalActual)}
                    icon={ChartIcon}
                />
                <StatCard
                    label="Remaining"
                    value={formatCurrency(stats.remainingBudget)}
                    description={
                        stats.remainingBudget < 0
                            ? "Exceeding budget"
                            : "Under budget"
                    }
                    trend={stats.remainingBudget < 0 ? "down" : "up"}
                    trendValue={`${stats.percentageUsed}%`}
                />
                <StatCard
                    label="Utilization"
                    value={`${stats.percentageUsed}%`}
                    description="Total budget consumption"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Monitoring Section */}
                <div className="lg:col-span-2 space-y-8">
                    <Card noPadding>
                        <div className="p-6 border-b border-stone-100 flex items-center justify-between">
                            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest">
                                Allocation by Category
                            </h3>
                            <Link
                                href={route("monitoring")}
                                className="text-xs font-bold text-stone-400 hover:text-stone-900 transition-colors uppercase tracking-widest"
                            >
                                Full Analysis →
                            </Link>
                        </div>
                        <div className="p-6 space-y-6">
                            {stats.chartData.labels?.map((label, i) => {
                                const budget = stats.chartData.budget[i];
                                const actual = stats.chartData.actual[i];
                                const percentage =
                                    budget > 0 ? (actual / budget) * 100 : 0;
                                return (
                                    <div key={label}>
                                        <div className="flex justify-between items-end mb-2">
                                            <div>
                                                <span className="text-sm font-bold text-stone-900">
                                                    {label}
                                                </span>
                                                <div className="text-[10px] font-bold text-stone-400 uppercase tracking-tight mt-0.5">
                                                    {formatCurrency(actual)} of{" "}
                                                    {formatCurrency(budget)}
                                                </div>
                                            </div>
                                            <span
                                                className={`text-xs font-bold ${percentage > 100 ? "text-red-600" : "text-stone-600"}`}
                                            >
                                                {Math.round(percentage)}%
                                            </span>
                                        </div>
                                        <div className="w-full bg-stone-100 rounded-full h-1.5 overflow-hidden">
                                            <div
                                                className={`h-full transition-all duration-500 rounded-full ${percentage > 100 ? "bg-red-500" : percentage > 80 ? "bg-stone-800" : "bg-stone-900"}`}
                                                style={{
                                                    width: `${Math.min(percentage, 100)}%`,
                                                }}
                                            ></div>
                                        </div>
                                    </div>
                                );
                            })}
                            {stats.chartData.labels?.length === 0 && (
                                <div className="text-center py-10">
                                    <p className="text-sm text-stone-400 font-medium tracking-tight">
                                        No budgetary data found for this period.
                                    </p>
                                </div>
                            )}
                        </div>
                    </Card>
                </div>

                {/* Sidebar Section */}
                <div className="space-y-8">
                    <Card noPadding>
                        <div className="p-6 border-b border-stone-100">
                            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest">
                                Recent Activity
                            </h3>
                        </div>
                        <div className="divide-y divide-stone-50">
                            {stats.recentTransactions.map((tx) => (
                                <div
                                    key={tx.id}
                                    className="p-6 hover:bg-stone-50 transition-colors duration-150"
                                >
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="text-sm font-bold text-stone-900 truncate pr-4">
                                            {tx.description}
                                        </span>
                                        <span className="text-sm font-bold text-stone-900 whitespace-nowrap">
                                            {formatCurrency(tx.amount)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center mt-2">
                                        <Badge
                                            variant="default"
                                            className="text-[10px]"
                                        >
                                            {tx.budget_category.name}
                                        </Badge>
                                        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-tighter">
                                            {tx.expense_date}
                                        </span>
                                    </div>
                                </div>
                            ))}
                            {stats.recentTransactions.length === 0 && (
                                <div className="p-10 text-center">
                                    <p className="text-xs font-bold text-stone-300 uppercase tracking-widest">
                                        No recent transactions
                                    </p>
                                </div>
                            )}
                        </div>
                        <div className="p-6 border-t border-stone-100 bg-stone-50/50">
                            <Link href={route("expenses.index")}>
                                <Button
                                    variant="secondary"
                                    className="w-full justify-center"
                                >
                                    View Ledger
                                </Button>
                            </Link>
                        </div>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
