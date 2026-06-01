import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Head, Link, router } from "@inertiajs/react";
import PageHeader from "@/Components/UI/PageHeader";
import Card from "@/Components/UI/Card";
import Table from "@/Components/UI/Table";
import Badge from "@/Components/UI/Badge";
import Button from "@/Components/UI/Button";
import Input from "@/Components/UI/Input";

export default function Index({ auth, periods, filters }) {
    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this period?")) {
            router.delete(route("budget-periods.destroy", id));
        }
    };

    return (
        <AppLayout>
            <Head title="Budget Periods" />

            <PageHeader
                title="Budget Periods"
                description="Manage operational timelines and active budget cycles"
                actions={
                    <div className="flex items-center gap-3">
                        <Input
                            type="text"
                            placeholder="Filter by name..."
                            className="w-64"
                            defaultValue={filters.search}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    router.get(
                                        route("budget-periods.index"),
                                        { search: e.target.value },
                                        { preserveState: true },
                                    );
                                }
                            }}
                        />
                        <Link href={route("budget-periods.create")}>
                            <Button>New Period</Button>
                        </Link>
                    </div>
                }
            />

            <Card noPadding>
                <Table
                    headings={[
                        "Period Name",
                        "Cycle",
                        "Duration",
                        "Status",
                        "Actions",
                    ]}
                >
                    {periods.data.map((period) => (
                        <Table.Row key={period.id}>
                            <Table.Cell className="font-bold text-stone-900">
                                {period.name}
                            </Table.Cell>
                            <Table.Cell>
                                <span className="text-xs font-bold text-stone-400 uppercase tracking-tighter">
                                    {new Date(
                                        0,
                                        period.month - 1,
                                    ).toLocaleString("en-US", {
                                        month: "short",
                                    })}{" "}
                                    {period.year}
                                </span>
                            </Table.Cell>
                            <Table.Cell>
                                <div className="text-xs font-medium text-stone-500">
                                    {period.start_date} — {period.end_date}
                                </div>
                            </Table.Cell>
                            <Table.Cell>
                                <Badge
                                    variant={
                                        period.status === "active"
                                            ? "success"
                                            : period.status === "draft"
                                              ? "warning"
                                              : "default"
                                    }
                                >
                                    {period.status}
                                </Badge>
                            </Table.Cell>
                            <Table.Cell>
                                <div className="flex items-center gap-2">
                                    <Link
                                        href={route(
                                            "budget-periods.edit",
                                            period.id,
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
                                        onClick={() => handleDelete(period.id)}
                                    >
                                        Delete
                                    </Button>
                                </div>
                            </Table.Cell>
                        </Table.Row>
                    ))}
                </Table>

                <div className="p-6 border-t border-stone-100 flex items-center justify-between">
                    <div className="text-xs font-bold text-stone-400 uppercase tracking-widest">
                        Page {periods.current_page} of {periods.last_page} •{" "}
                        {periods.total} Records
                    </div>
                    <div className="flex gap-2">
                        {periods.links.map((link, i) => (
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
