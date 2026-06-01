import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Head, Link, router } from "@inertiajs/react";
import PageHeader from "@/Components/UI/PageHeader";
import Card from "@/Components/UI/Card";
import Table from "@/Components/UI/Table";
import Badge from "@/Components/UI/Badge";
import Button from "@/Components/UI/Button";
import Input from "@/Components/UI/Input";

export default function Index({ auth, categories, filters }) {
    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this category?")) {
            router.delete(route("budget-categories.destroy", id));
        }
    };

    return (
        <AppLayout>
            <Head title="Budget Categories" />

            <PageHeader
                title="Expense Categories"
                description="Organize budget items by functional grouping"
                actions={
                    <div className="flex items-center gap-3">
                        <Input
                            type="text"
                            placeholder="Find category..."
                            className="w-64"
                            defaultValue={filters.search}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    router.get(
                                        route("budget-categories.index"),
                                        { search: e.target.value },
                                        { preserveState: true },
                                    );
                                }
                            }}
                        />
                        <Link href={route("budget-categories.create")}>
                            <Button>Add Category</Button>
                        </Link>
                    </div>
                }
            />

            <Card noPadding>
                <Table
                    headings={[
                        "Category Name",
                        "Description",
                        "System Status",
                        "Actions",
                    ]}
                >
                    {categories.data.map((category) => (
                        <Table.Row key={category.id}>
                            <Table.Cell className="font-bold text-stone-900">
                                {category.name}
                            </Table.Cell>
                            <Table.Cell className="max-w-xs truncate text-stone-400 font-medium">
                                {category.description || "—"}
                            </Table.Cell>
                            <Table.Cell>
                                <Badge
                                    variant={
                                        category.status ? "success" : "danger"
                                    }
                                >
                                    {category.status ? "Active" : "Archived"}
                                </Badge>
                            </Table.Cell>
                            <Table.Cell>
                                <div className="flex items-center gap-2">
                                    <Link
                                        href={route(
                                            "budget-categories.edit",
                                            category.id,
                                        )}
                                    >
                                        <Button
                                            variant="secondary"
                                            className="!py-1 !px-3 text-xs"
                                        >
                                            Configure
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="danger"
                                        className="!py-1 !px-3 text-xs"
                                        onClick={() =>
                                            handleDelete(category.id)
                                        }
                                    >
                                        Remove
                                    </Button>
                                </div>
                            </Table.Cell>
                        </Table.Row>
                    ))}
                    {categories.data.length === 0 && (
                        <Table.Row>
                            <Table.Cell
                                colSpan="4"
                                className="py-12 text-center text-stone-400 font-medium"
                            >
                                No categories defined. Start by adding one
                                above.
                            </Table.Cell>
                        </Table.Row>
                    )}
                </Table>

                <div className="p-6 border-t border-stone-100 flex items-center justify-between">
                    <div className="text-xs font-bold text-stone-400 uppercase tracking-widest">
                        Page {categories.current_page} of {categories.last_page}{" "}
                        • {categories.total} Units
                    </div>
                    <div className="flex gap-2">
                        {categories.links.map((link, i) => (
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
