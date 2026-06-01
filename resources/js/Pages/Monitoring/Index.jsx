import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Head, router } from "@inertiajs/react";
import PageHeader from "@/Components/UI/PageHeader";
import Card from "@/Components/UI/Card";
import Table from "@/Components/UI/Table";
import Select from "@/Components/UI/Select";
import Badge from "@/Components/UI/Badge";

export default function Index({
    auth,
    monitoringData,
    periods,
    activePeriod,
    filters,
}) {
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
        }).format(amount);
    };

    return (
        <AppLayout>
            <Head title="Budget Monitoring" />

            <PageHeader
                title="Performance Monitoring"
                description="Comparative analysis of planned allocation vs. actual expenditure"
                actions={
                    <Select
                        className="w-64"
                        value={filters.period_id || activePeriod?.id || ""}
                        onChange={(e) => {
                            router.get(
                                route("monitoring"),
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

            <Card noPadding>
                <Table
                    headings={[
                        "Classification",
                        "Allocated Budget",
                        "Actual Spend",
                        "Difference",
                        "Utilization Status",
                    ]}
                >
                    {monitoringData.map((item) => (
                        <Table.Row key={item.category_name}>
                            <Table.Cell className="font-bold text-stone-900">
                                {item.category_name}
                            </Table.Cell>
                            <Table.Cell className="font-medium text-stone-600">
                                {formatCurrency(item.budget_amount)}
                            </Table.Cell>
                            <Table.Cell className="font-medium text-stone-600">
                                {formatCurrency(item.actual_amount)}
                            </Table.Cell>
                            <Table.Cell>
                                <span
                                    className={`font-bold ${item.remaining_amount < 0 ? "text-red-600" : "text-emerald-600"}`}
                                >
                                    {formatCurrency(item.remaining_amount)}
                                </span>
                            </Table.Cell>
                            <Table.Cell>
                                <div className="flex flex-col gap-1.5 min-w-[120px]">
                                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-tighter">
                                        <span
                                            className={
                                                item.percentage_used > 100
                                                    ? "text-red-600"
                                                    : "text-stone-400"
                                            }
                                        >
                                            {item.percentage_used}% Expended
                                        </span>
                                        {item.percentage_used > 100 && (
                                            <span className="text-red-600">
                                                Over Budget
                                            </span>
                                        )}
                                    </div>
                                    <div className="w-full bg-stone-100 rounded-full h-1.5 overflow-hidden">
                                        <div
                                            className={`h-full transition-all duration-500 ${
                                                item.percentage_used > 100
                                                    ? "bg-red-500"
                                                    : item.percentage_used > 80
                                                      ? "bg-stone-800"
                                                      : "bg-stone-900"
                                            }`}
                                            style={{
                                                width: `${Math.min(item.percentage_used, 100)}%`,
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            </Table.Cell>
                        </Table.Row>
                    ))}
                    {monitoringData.length === 0 && (
                        <Table.Row>
                            <Table.Cell
                                colSpan="5"
                                className="py-12 text-center text-stone-400 font-medium tracking-tight"
                            >
                                No budgetary data available for synchronization
                                in this period.
                            </Table.Cell>
                        </Table.Row>
                    )}
                </Table>
            </Card>
        </AppLayout>
    );
}
