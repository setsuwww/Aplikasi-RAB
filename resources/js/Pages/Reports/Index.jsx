import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Head, useForm } from "@inertiajs/react";
import PageHeader from "@/Components/UI/PageHeader";
import Card from "@/Components/UI/Card";
import Button from "@/Components/UI/Button";
import Select from "@/Components/UI/Select";

export default function Index({ auth, periods }) {
    const { data, setData } = useForm({
        period_id: periods[0]?.id || "",
    });

    const handleExport = (type) => {
        if (!data.period_id) {
            alert("Selection required: Please specify a budgetary period.");
            return;
        }
        window.open(
            route(`reports.${type}`, { period_id: data.period_id }),
            "_blank",
        );
    };

    return (
        <AppLayout>
            <Head title="Financial Reports" />

            <PageHeader
                title="Intelligence & Reporting"
                description="Export comprehensive budgetary performance data for external audit or internal review"
            />

            <div className="max-w-4xl space-y-8">
                <Card>
                    <div className="max-w-xl">
                        <div className="mb-8">
                            <Select
                                label="Target Operational Period"
                                value={data.period_id}
                                onChange={(e) =>
                                    setData("period_id", e.target.value)
                                }
                                required
                            >
                                <option value="">
                                    Select a cycle to generate reporting
                                </option>
                                {periods.map((period) => (
                                    <option key={period.id} value={period.id}>
                                        {period.name} ({period.month}/
                                        {period.year})
                                    </option>
                                ))}
                            </Select>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <Button
                                className="w-full sm:w-auto"
                                onClick={() => handleExport("excel")}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={1.5}
                                    stroke="currentColor"
                                    className="w-4 h-4 mr-2"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125h-7.5c-.621 0-1.125.504-1.125 1.125m0-13.875A1.125 1.125 0 0116.125 4.5h2.25A1.125 1.125 0 0119.5 5.625V18.75m-9.75-13.125c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v13.125m-1.125-13.125h-3.75a1.125 1.125 0 00-1.125 1.125V18.75"
                                    />
                                </svg>
                                Microsoft Excel (.xlsx)
                            </Button>
                            <Button
                                variant="secondary"
                                className="w-full sm:w-auto"
                                onClick={() => handleExport("pdf")}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={1.5}
                                    stroke="currentColor"
                                    className="w-4 h-4 mr-2 text-stone-400"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                                    />
                                </svg>
                                Portable Document Format (.pdf)
                            </Button>
                        </div>
                    </div>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h3 className="text-xs font-bold text-stone-900 uppercase tracking-widest border-b border-stone-200 pb-2">
                            Report Content Summary
                        </h3>
                        <p className="text-sm text-stone-500 leading-relaxed font-medium">
                            Our standardized reports provide a full categorical
                            breakdown of budget allocations, realized expenses,
                            and variance analysis. Use these documents for
                            fiscal transparency and operational planning.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-xs font-bold text-stone-900 uppercase tracking-widest border-b border-stone-200 pb-2">
                            Audit Information
                        </h3>
                        <p className="text-sm text-stone-500 leading-relaxed font-medium">
                            Reports generated are time-stamped and reflect the
                            system state at the moment of creation. Ensure all
                            disbursements are finalized before generating
                            quarterly statements.
                        </p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
