import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import PageHeader from "@/Components/UI/PageHeader";
import Card from "@/Components/UI/Card";
import Button from "@/Components/UI/Button";
import Input from "@/Components/UI/Input";
import Select from "@/Components/UI/Select";

export default function Edit({ auth, plan, periods, categories }) {
    const { data, setData, put, processing, errors } = useForm({
        budget_period_id: plan.budget_period_id || "",
        budget_category_id: plan.budget_category_id || "",
        planned_amount: plan.planned_amount || "",
        notes: plan.notes || "",
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("budget-plans.update", plan.id));
    };

    return (
        <AppLayout>
            <Head title="Edit Budget Plan" />

            <PageHeader
                title="Adjust Allocation"
                description="Modifying the planned budget for the selected category"
            />

            <div className="max-w-2xl">
                <Card>
                    <form onSubmit={submit} className="space-y-6">
                        <Select
                            label="Target Period"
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
                                    {period.name} ({period.month}/{period.year})
                                </option>
                            ))}
                        </Select>

                        <Select
                            label="Expense Category"
                            value={data.budget_category_id}
                            onChange={(e) =>
                                setData("budget_category_id", e.target.value)
                            }
                            error={errors.budget_category_id}
                            required
                        >
                            <option value="">Choose Category</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </Select>

                        <Input
                            label="Planned Allocation (IDR)"
                            type="number"
                            value={data.planned_amount}
                            onChange={(e) =>
                                setData("planned_amount", e.target.value)
                            }
                            error={errors.planned_amount}
                            required
                            step="0.01"
                        />

                        <div className="w-full">
                            <label className="block text-sm font-medium text-stone-700 mb-1.5">
                                Allocation Notes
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
                            <Link href={route("budget-plans.index")}>
                                <Button variant="secondary">Cancel</Button>
                            </Link>
                            <Button type="submit" processing={processing}>
                                Update Allocation
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
