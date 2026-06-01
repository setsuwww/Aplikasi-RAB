import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Head } from "@inertiajs/react";
import DeleteUserForm from "./Partials/DeleteUserForm";
import UpdatePasswordForm from "./Partials/UpdatePasswordForm";
import UpdateProfileInformationForm from "./Partials/UpdateProfileInformationForm";
import PageHeader from "@/Components/UI/PageHeader";
import Card from "@/Components/UI/Card";

export default function Edit({ auth, mustVerifyEmail, status }) {
    return (
        <AppLayout>
            <Head title="Account Settings" />

            <PageHeader
                title="Account Settings"
                description="Manage your professional profile and security preferences"
            />

            <div className="max-w-4xl space-y-10">
                <Card>
                    <div className="max-w-xl">
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                        />
                    </div>
                </Card>

                <Card>
                    <div className="max-w-xl">
                        <UpdatePasswordForm />
                    </div>
                </Card>

                <Card className="border-red-100 bg-red-50/10">
                    <div className="max-w-xl">
                        <DeleteUserForm />
                    </div>
                </Card>
            </div>
        </AppLayout>
    );
}
