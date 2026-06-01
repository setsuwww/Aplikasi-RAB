import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import PageHeader from "@/Components/UI/PageHeader";
import Card from "@/Components/UI/Card";
import Button from "@/Components/UI/Button";
import Input from "@/Components/UI/Input";
import Select from "@/Components/UI/Select";

export default function Create({ auth, periods, categories, activePeriod }) {
    const { data, setData, post, processing, errors } = useForm({
        budget_period_id: activePeriod?.id || "",
        budget_category_id: "",
        planned_amount: "",
        notes: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("budget-plans.store"));
    };

    return (
        <AppLayout>
            <Head title="Create Budget Plan" />

            <PageHeader
                title="Define Allocation"
                description="Set a planned budget amount for a specific operational category"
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
                            <option value="">
                                Select an active or upcoming period
                            </option>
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
                            <option value="">
                                Choose a functional category
                            </option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </Select>

                        <Input
                            label="Planned Allocation (IDR)"
                            type="number"
                            placeholder="0.00"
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
                                placeholder="Justification or details for this budget item..."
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
                                Save Allocation
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
