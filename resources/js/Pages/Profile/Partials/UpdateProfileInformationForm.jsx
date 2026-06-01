import React from "react";
import Button from "@/Components/UI/Button";
import Input from "@/Components/UI/Input";
import { Transition } from "@headlessui/react";
import { Link, useForm, usePage } from "@inertiajs/react";

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = "",
}) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
        });

    const submit = (e) => {
        e.preventDefault();
        patch(route("profile.update"));
    };

    return (
        <section className={className}>
            <header>
                <h2 className="text-sm font-bold text-stone-900 uppercase tracking-widest">
                    Identity Parameters
                </h2>

                <p className="mt-1 text-sm text-stone-500 font-medium">
                    Maintain your professional identity and contact vector
                    within the system.
                </p>
            </header>

            <form onSubmit={submit} className="mt-8 space-y-6">
                <Input
                    label="Full Legal Name"
                    id="name"
                    value={data.name}
                    onChange={(e) => setData("name", e.target.value)}
                    required
                    autoComplete="name"
                    error={errors.name}
                />

                <Input
                    label="Email Address"
                    id="email"
                    type="email"
                    value={data.email}
                    onChange={(e) => setData("email", e.target.value)}
                    required
                    autoComplete="username"
                    error={errors.email}
                />

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div>
                        <p className="mt-2 text-sm text-stone-800">
                            Verification Pending:
                            <Link
                                href={route("verification.send")}
                                method="post"
                                as="button"
                                className="ml-2 text-stone-500 underline hover:text-stone-900 transition-colors"
                            >
                                Re-issue verification protocol.
                            </Link>
                        </p>

                        {status === "verification-link-sent" && (
                            <div className="mt-2 text-xs font-bold text-emerald-600 uppercase tracking-widest">
                                Verification link deployed to inbox.
                            </div>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4 pt-4 border-t border-stone-100">
                    <Button type="submit" processing={processing}>
                        Commit Changes
                    </Button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
                            Changes Synchronized.
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
