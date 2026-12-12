"use client";

import Button from "./Button";

export default function ConfirmationDialog({
                                               isOpen,
                                               title = "Confirm Action",
                                               message = "Are you sure you want to proceed?",
                                               confirmText = "Confirm",
                                               cancelText = "Cancel",
                                               variant = "danger",
                                               isLoading = false,
                                               onConfirm,
                                               onCancel,
                                           }) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
            role="dialog"
            aria-modal="true"
        >
            <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-lg">
                <h3 className="text-base font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm text-slate-600">{message}</p>

                <div className="mt-6 flex justify-end gap-3">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={isLoading}
                        onClick={onCancel}
                    >
                        {cancelText}
                    </Button>
                    <Button
                        type="button"
                        variant={variant}
                        disabled={isLoading}
                        onClick={onConfirm}
                    >
                        {isLoading ? "Please wait..." : confirmText}
                    </Button>
                </div>
            </div>
        </div>
    );
}