import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import PageHeader from "@/Components/UI/PageHeader";
import Card from "@/Components/UI/Card";
import Button from "@/Components/UI/Button";
import Input from "@/Components/UI/Input";
import Select from "@/Components/UI/Select";

export default function Edit({ auth, period }) {
    const { data, setData, put, processing, errors } = useForm({
        name: period.name || "",
        month: period.month || "",
        year: period.year || "",
        start_date: period.start_date || "",
        end_date: period.end_date || "",
        status: period.status || "draft",
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("budget-periods.update", period.id));
    };

    return (
        <AppLayout>
            <Head title="Edit Budget Period" />

            <PageHeader
                title="Modify Period"
                description={`Adjusting configuration for ${period.name}`}
            />

            <div className="max-w-3xl">
                <Card>
                    <form onSubmit={submit} className="space-y-6">
                        <Input
                            label="Period Designation"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            error={errors.name}
                            required
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Select
                                label="Target Month"
                                value={data.month}
                                onChange={(e) =>
                                    setData("month", e.target.value)
                                }
                                error={errors.month}
                                required
                            >
                                {Array.from({ length: 12 }, (_, i) => (
                                    <option key={i + 1} value={i + 1}>
                                        {new Date(0, i).toLocaleString(
                                            "en-US",
                                            { month: "long" },
                                        )}
                                    </option>
                                ))}
                            </Select>

                            <Input
                                label="Fiscal Year"
                                type="number"
                                value={data.year}
                                onChange={(e) =>
                                    setData("year", e.target.value)
                                }
                                error={errors.year}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Commencement Date"
                                type="date"
                                value={data.start_date}
                                onChange={(e) =>
                                    setData("start_date", e.target.value)
                                }
                                error={errors.start_date}
                                required
                            />

                            <Input
                                label="Conclusion Date"
                                type="date"
                                value={data.end_date}
                                onChange={(e) =>
                                    setData("end_date", e.target.value)
                                }
                                error={errors.end_date}
                                required
                            />
                        </div>

                        <Select
                            label="Operational Status"
                            value={data.status}
                            onChange={(e) => setData("status", e.target.value)}
                            error={errors.status}
                            required
                        >
                            <option value="draft">
                                Draft - Private / In Preparation
                            </option>
                            <option value="active">
                                Active - Live Monitoring
                            </option>
                            <option value="closed">
                                Closed - Read Only / Archived
                            </option>
                        </Select>

                        <div className="pt-6 border-t border-stone-100 flex items-center justify-end gap-3">
                            <Link href={route("budget-periods.index")}>
                                <Button variant="secondary">Cancel</Button>
                            </Link>
                            <Button type="submit" processing={processing}>
                                Update Parameters
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
