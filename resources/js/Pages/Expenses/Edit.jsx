import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import PageHeader from "@/Components/UI/PageHeader";
import Card from "@/Components/UI/Card";
import Button from "@/Components/UI/Button";
import Input from "@/Components/UI/Input";
import Select from "@/Components/UI/Select";

export default function Edit({ auth, expense, periods, categories }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: "PUT",
        budget_period_id: expense.budget_period_id || "",
        budget_category_id: expense.budget_category_id || "",
        expense_date: expense.expense_date
            ? expense.expense_date.split("T")[0]
            : "",
        description: expense.description || "",
        amount: expense.amount || "",
        receipt: null,
        notes: expense.notes || "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("expenses.update", expense.id));
    };

    return (
        <AppLayout>
            <Head title="Edit Expense" />

            <PageHeader
                title="Modify Transaction"
                description={`Updating details for record #${expense.id}`}
            />

            <div className="max-w-3xl">
                <Card>
                    <form onSubmit={submit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Transaction Date"
                                type="date"
                                value={data.expense_date}
                                onChange={(e) =>
                                    setData("expense_date", e.target.value)
                                }
                                error={errors.expense_date}
                                required
                            />
                            <Select
                                label="Operational Period"
                                value={data.budget_period_id}
                                onChange={(e) =>
                                    setData("budget_period_id", e.target.value)
                                }
                                error={errors.budget_period_id}
                                required
                            >
                                <option value="">Select Period</option>
                                {periods.map((period) => (
                                    <option key={period.id} value={period.id}>
                                        {period.name}
                                    </option>
                                ))}
                            </Select>
                        </div>

                        <Select
                            label="Functional Category"
                            value={data.budget_category_id}
                            onChange={(e) =>
                                setData("budget_category_id", e.target.value)
                            }
                            error={errors.budget_category_id}
                            required
                        >
                            <option value="">Select Category</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </Select>

                        <Input
                            label="Transaction Description"
                            value={data.description}
                            onChange={(e) =>
                                setData("description", e.target.value)
                            }
                            error={errors.description}
                            required
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Disbursement Amount (IDR)"
                                type="number"
                                value={data.amount}
                                onChange={(e) =>
                                    setData("amount", e.target.value)
                                }
                                error={errors.amount}
                                required
                                step="0.01"
                            />
                            <div className="w-full">
                                <label className="block text-sm font-medium text-stone-700 mb-1.5">
                                    Update Evidence
                                </label>
                                <input
                                    type="file"
                                    className="w-full px-3 py-[7px] text-xs border border-stone-200 focus:border-stone-400 focus:ring-0 bg-stone-50 file:mr-4 file:py-1 file:px-3 file:border-0 file:text-[10px] file:font-bold file:bg-stone-900 file:text-white file:uppercase file:tracking-widest cursor-pointer"
                                    onChange={(e) =>
                                        setData("receipt", e.target.files[0])
                                    }
                                />
                                {errors.receipt && (
                                    <p className="mt-1.5 text-xs text-red-600">
                                        {errors.receipt}
                                    </p>
                                )}
                                {expense.receipt_path && (
                                    <div className="mt-2">
                                        <a
                                            href={`/storage/${expense.receipt_path}`}
                                            target="_blank"
                                            className="text-[10px] font-bold text-stone-400 hover:text-stone-900 uppercase tracking-widest border-b border-stone-200"
                                        >
                                            View Existing Attachment
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="w-full">
                            <label className="block text-sm font-medium text-stone-700 mb-1.5">
                                Internal Notes
                            </label>
                            <textarea
                                className="w-full px-3 py-2 text-sm border border-stone-200 focus:border-stone-400 focus:ring-0 transition-all duration-200 bg-white placeholder:text-stone-400 min-h-[100px]"
                                value={data.notes}
                                onChange={(e) =>
                                    setData("notes", e.target.value)
                                }
                            ></textarea>
                            {errors.notes && (
                                <p className="mt-1.5 text-xs text-red-600">
                                    {errors.notes}
                                </p>
                            )}
                        </div>

                        <div className="pt-6 border-t border-stone-100 flex items-center justify-end gap-3">
                            <Link href={route("expenses.index")}>
                                <Button variant="secondary">Cancel</Button>
                            </Link>
                            <Button type="submit" processing={processing}>
                                Update Transaction
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
