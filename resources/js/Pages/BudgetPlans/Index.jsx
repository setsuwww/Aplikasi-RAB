import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Head, Link, router } from "@inertiajs/react";
import PageHeader from "@/Components/UI/PageHeader";
import Card from "@/Components/UI/Card";
import Table from "@/Components/UI/Table";
import Button from "@/Components/UI/Button";
import Select from "@/Components/UI/Select";

export default function Index({ auth, plans, periods, filters }) {
    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this plan?")) {
            router.delete(route("budget-plans.destroy", id));
        }
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
        }).format(amount);
    };

    return (
        <AppLayout>
            <Head title="Budget Plans" />

            <PageHeader
                title="Budget Plans (RAB)"
                description="Consolidated resource allocation across operational categories"
                actions={
                    <div className="flex items-center gap-3">
                        <Select
                            className="w-64"
                            value={filters.period_id || ""}
                            onChange={(e) => {
                                router.get(
                                    route("budget-plans.index"),
                                    { period_id: e.target.value },
                                    { preserveState: true },
                                );
                            }}
                        >
                            <option value="">All Operational Periods</option>
                            {periods.map((period) => (
                                <option key={period.id} value={period.id}>
                                    {period.name} ({period.month}/{period.year})
                                </option>
                            ))}
                        </Select>
                        <Link href={route("budget-plans.create")}>
                            <Button>Initialize Plan</Button>
                        </Link>
                    </div>
                }
            />

            <Card noPadding>
                <Table
                    headings={[
                        "Operational Period",
                        "Classification",
                        "Allocated Amount",
                        "Context",
                        "Actions",
                    ]}
                >
                    {plans.data.map((plan) => (
                        <Table.Row key={plan.id}>
                            <Table.Cell>
                                <span className="text-xs font-bold text-stone-900 uppercase tracking-widest">
                                    {plan.budget_period.name}
                                </span>
                            </Table.Cell>
                            <Table.Cell className="font-bold text-stone-900">
                                {plan.budget_category.name}
                            </Table.Cell>
                            <Table.Cell className="font-bold text-stone-900">
                                {formatCurrency(plan.planned_amount)}
                            </Table.Cell>
                            <Table.Cell className="max-w-xs truncate text-stone-400 italic">
                                {plan.notes || "—"}
                            </Table.Cell>
                            <Table.Cell>
                                <div className="flex items-center gap-2">
                                    <Link
                                        href={route(
                                            "budget-plans.edit",
                                            plan.id,
                                        )}
                                    >
                                        <Button
                                            variant="secondary"
                                            className="!py-1 !px-3 text-xs"
                                        >
                                            Edit Allocation
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="danger"
                                        className="!py-1 !px-3 text-xs"
                                        onClick={() => handleDelete(plan.id)}
                                    >
                                        Delete
                                    </Button>
                                </div>
                            </Table.Cell>
                        </Table.Row>
                    ))}
                    {plans.data.length === 0 && (
                        <Table.Row>
                            <Table.Cell
                                colSpan="5"
                                className="py-12 text-center text-stone-400 font-medium tracking-tight"
                            >
                                No allocations found. Define a plan to begin
                                monitoring.
                            </Table.Cell>
                        </Table.Row>
                    )}
                </Table>

                <div className="p-6 border-t border-stone-100 flex items-center justify-between">
                    <div className="text-xs font-bold text-stone-400 uppercase tracking-widest">
                        Page {plans.current_page} of {plans.last_page} •{" "}
                        {plans.total} Allocations
                    </div>
                    <div className="flex gap-2">
                        {plans.links.map((link, i) => (
                            <Link
                                key={i}
                                href={link.url || "#"}
                                className={`px-3 py-1 text-xs font-bold rounded border transition-all duration-200 ${
                                    link.active
                                        ? "bg-stone-900 text-white border-stone-900"
                                        : "bg-white text-stone-500 border-stone-200 hover:bg-stone-50"
                                } ${!link.url && "opacity-30 cursor-not-allowed"}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                </div>
            </Card>
        </AppLayout>
    );
}
