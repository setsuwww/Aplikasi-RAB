import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import PageHeader from "@/Components/UI/PageHeader";
import Card from "@/Components/UI/Card";
import Button from "@/Components/UI/Button";
import Input from "@/Components/UI/Input";
import Select from "@/Components/UI/Select";

export default function Create({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        description: "",
        status: true,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("budget-categories.store"));
    };

    return (
        <AppLayout>
            <Head title="Create Budget Category" />

            <PageHeader
                title="New Category"
                description="Define a new functional classification for expenses"
            />

            <div className="max-w-xl">
                <Card>
                    <form onSubmit={submit} className="space-y-6">
                        <Input
                            label="Category Name"
                            placeholder="e.g. Personnel Costs, Infrastructure"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            error={errors.name}
                            required
                        />

                        <div className="w-full">
                            <label className="block text-sm font-medium text-stone-700 mb-1.5">
                                Narrative Description
                            </label>
                            <textarea
                                className="w-full px-3 py-2 text-sm border border-stone-200 focus:border-stone-400 focus:ring-0 transition-all duration-200 bg-white placeholder:text-stone-400 min-h-[100px]"
                                value={data.description}
                                onChange={(e) =>
                                    setData("description", e.target.value)
                                }
                                placeholder="Optional context for this category..."
                            ></textarea>
                            {errors.description && (
                                <p className="mt-1.5 text-xs text-red-600">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        <Select
                            label="Activation Status"
                            value={data.status}
                            onChange={(e) =>
                                setData("status", e.target.value === "true")
                            }
                            error={errors.status}
                            required
                        >
                            <option value="true">
                                Active - Available for Planning
                            </option>
                            <option value="false">
                                Inactive - Archived from selection
                            </option>
                        </Select>

                        <div className="pt-6 border-t border-stone-100 flex items-center justify-end gap-3">
                            <Link href={route("budget-categories.index")}>
                                <Button variant="secondary">Cancel</Button>
                            </Link>
                            <Button type="submit" processing={processing}>
                                Save Category
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
