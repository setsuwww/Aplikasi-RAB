import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Head, Link, router } from "@inertiajs/react";
import PageHeader from "@/Components/UI/PageHeader";
import Card from "@/Components/UI/Card";
import Table from "@/Components/UI/Table";
import Button from "@/Components/UI/Button";
import Select from "@/Components/UI/Select";
import Badge from "@/Components/UI/Badge";

export default function Index({ auth, expenses, periods, filters }) {
    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this expense record?")) {
            router.delete(route("expenses.destroy", id));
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
            <Head title="Expense Ledger" />

            <PageHeader
                title="Expense Ledger"
                description="Chronological record of actual expenditures and receipts"
                actions={
                    <div className="flex items-center gap-3">
                        <Select
                            className="w-64"
                            value={filters.period_id || ""}
                            onChange={(e) => {
                                router.get(
                                    route("expenses.index"),
                                    { period_id: e.target.value },
                                    { preserveState: true },
                                );
                            }}
                        >
                            <option value="">All Operational Periods</option>
                            {periods.map((period) => (
                                <option key={period.id} value={period.id}>
                                    {period.name}
                                </option>
                            ))}
                        </Select>
                        <Link href={route("expenses.create")}>
                            <Button>Record Expense</Button>
                        </Link>
                    </div>
                }
            />

            <Card noPadding>
                <Table
                    headings={[
                        "Date",
                        "Classification",
                        "Description",
                        "Amount",
                        "Evidence",
                        "Actions",
                    ]}
                >
                    {expenses.data.map((expense) => (
                        <Table.Row key={expense.id}>
                            <Table.Cell>
                                <span className="text-xs font-bold text-stone-500 uppercase tracking-tighter">
                                    {expense.expense_date}
                                </span>
                            </Table.Cell>
                            <Table.Cell>
                                <Badge
                                    variant="default"
                                    className="text-[10px]"
                                >
                                    {expense.budget_category.name}
                                </Badge>
                            </Table.Cell>
                            <Table.Cell className="font-medium text-stone-900">
                                {expense.description}
                            </Table.Cell>
                            <Table.Cell className="font-bold text-stone-900">
                                {formatCurrency(expense.amount)}
                            </Table.Cell>
                            <Table.Cell>
                                {expense.receipt_path ? (
                                    <a
                                        href={`/storage/${expense.receipt_path}`}
                                        target="_blank"
                                        className="text-[10px] font-bold text-stone-400 hover:text-stone-900 uppercase tracking-widest border-b border-stone-200"
                                    >
                                        View Attachment
                                    </a>
                                ) : (
                                    <span className="text-[10px] font-bold text-stone-200 uppercase tracking-widest">
                                        No evidence
                                    </span>
                                )}
                            </Table.Cell>
                            <Table.Cell>
                                <div className="flex items-center gap-2">
                                    <Link
                                        href={route(
                                            "expenses.edit",
                                            expense.id,
                                        )}
                                    >
                                        <Button
                                            variant="secondary"
                                            className="!py-1 !px-3 text-xs"
                                        >
                                            Edit
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="danger"
                                        className="!py-1 !px-3 text-xs"
                                        onClick={() => handleDelete(expense.id)}
                                    >
                                        Delete
                                    </Button>
                                </div>
                            </Table.Cell>
                        </Table.Row>
                    ))}
                    {expenses.data.length === 0 && (
                        <Table.Row>
                            <Table.Cell
                                colSpan="6"
                                className="py-12 text-center text-stone-400 font-medium tracking-tight"
                            >
                                Ledger is empty. No expenses recorded for the
                                selected criteria.
                            </Table.Cell>
                        </Table.Row>
                    )}
                </Table>

                <div className="p-6 border-t border-stone-100 flex items-center justify-between">
                    <div className="text-xs font-bold text-stone-400 uppercase tracking-widest">
                        Showing {expenses.from || 0} to {expenses.to || 0} of{" "}
                        {expenses.total} Transactions
                    </div>
                    <div className="flex gap-2">
                        {expenses.links.map((link, i) => (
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
