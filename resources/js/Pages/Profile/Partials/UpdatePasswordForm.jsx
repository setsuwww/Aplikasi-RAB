import React from "react";
import { useRef } from "react";
import Button from "@/Components/UI/Button";
import Input from "@/Components/UI/Input";
import { useForm } from "@inertiajs/react";
import { Transition } from "@headlessui/react";

export default function UpdatePasswordForm({ className = "" }) {
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const {
        data,
        setData,
        errors,
        put,
        reset,
        processing,
        recentlySuccessful,
    } = useForm({
        current_password: "",
        password: "",
        password_confirmation: "",
    });

    const updatePassword = (e) => {
        e.preventDefault();

        put(route("password.update"), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset("password", "password_confirmation");
                    passwordInput.current.focus();
                }

                if (errors.current_password) {
                    reset("current_password");
                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    return (
        <section className={className}>
            <header>
                <h2 className="text-sm font-bold text-stone-900 uppercase tracking-widest">
                    Security Credentials
                </h2>

                <p className="mt-1 text-sm text-stone-500 font-medium">
                    Ensure your access remains restricted and encrypted.
                </p>
            </header>

            <form onSubmit={updatePassword} className="mt-8 space-y-6">
                <Input
                    label="Current Access Key"
                    id="current_password"
                    ref={currentPasswordInput}
                    value={data.current_password}
                    onChange={(e) =>
                        setData("current_password", e.target.value)
                    }
                    type="password"
                    autoComplete="current-password"
                    error={errors.current_password}
                />

                <Input
                    label="New Access Key"
                    id="password"
                    ref={passwordInput}
                    value={data.password}
                    onChange={(e) => setData("password", e.target.value)}
                    type="password"
                    autoComplete="new-password"
                    error={errors.password}
                />

                <Input
                    label="Confirm New Access Key"
                    id="password_confirmation"
                    value={data.password_confirmation}
                    onChange={(e) =>
                        setData("password_confirmation", e.target.value)
                    }
                    type="password"
                    autoComplete="new-password"
                    error={errors.password_confirmation}
                />

                <div className="flex items-center gap-4 pt-4 border-t border-stone-100">
                    <Button type="submit" processing={processing}>
                        Synchronize Security
                    </Button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
                            Credentials Rotated Successfully.
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
