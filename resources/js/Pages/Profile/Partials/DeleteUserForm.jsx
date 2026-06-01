import React from "react";
import { useRef, useState } from "react";
import Button from "@/Components/UI/Button";
import Input from "@/Components/UI/Input";
import { useForm } from "@inertiajs/react";

export default function DeleteUserForm({ className = "" }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const passwordInput = useRef();

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
    } = useForm({
        password: "",
    });

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deleteUser = (e) => {
        e.preventDefault();

        destroy(route("profile.destroy"), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);
        reset();
    };

    return (
        <section className={`space-y-6 ${className}`}>
            <header>
                <h2 className="text-sm font-bold text-red-600 uppercase tracking-widest">
                    Decommission Account
                </h2>

                <p className="mt-1 text-sm text-stone-500 font-medium">
                    Permanent deletion of your professional profile and
                    associated data access.
                </p>
            </header>

            <Button variant="danger" onClick={confirmUserDeletion}>
                Execute Deletion
            </Button>

            {confirmingUserDeletion && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 backdrop-blur-sm p-4">
                    <div className="bg-white max-w-md w-full p-8 border border-stone-200 shadow-2xl">
                        <h2 className="text-lg font-bold text-stone-900 tracking-tight mb-2">
                            Critical Confirmation Required
                        </h2>
                        <p className="text-sm text-stone-500 font-medium mb-6 leading-relaxed">
                            This action is irreversible. All data persistence
                            will be terminated. Please enter your authentication
                            key to finalize decommissioning.
                        </p>

                        <form onSubmit={deleteUser} className="space-y-6">
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                ref={passwordInput}
                                value={data.password}
                                onChange={(e) =>
                                    setData("password", e.target.value)
                                }
                                placeholder="Authentication Key"
                                error={errors.password}
                                autoFocus
                            />

                            <div className="flex justify-end gap-3 pt-4 border-t border-stone-50">
                                <Button
                                    variant="secondary"
                                    onClick={closeModal}
                                >
                                    Abort
                                </Button>
                                <Button
                                    variant="danger"
                                    type="submit"
                                    processing={processing}
                                >
                                    Finalize Deletion
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
}
