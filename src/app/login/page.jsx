"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/auth";

export default function LoginPage() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    const validate = () => {
        const nextErrors = {};
        const emailValue = formData.email.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailValue) {
            nextErrors.email = "Email is required.";
        } else if (!emailRegex.test(emailValue)) {
            nextErrors.email = "Please enter a valid email address.";
        }

        if (!formData.password) {
            nextErrors.password = "Password is required.";
        } else if (formData.password.length < 4) {
            nextErrors.password = "Password must be at least 4 characters.";
        }

        return nextErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const nextErrors = validate();

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors);
            return;
        }

        setIsSubmitting(true);
        loginUser(formData);
        setIsSubmitting(false);
        router.push("/dashboard");
        router.refresh();
    };

    return (
        <div
            className="relative flex min-h-screen flex-col items-center justify-center bg-cover bg-center px-4 py-10"
            style={{

                backgroundImage: `url('/login-image.jpg')`,
            }}
        >
            {/* ছবির ওপর ডার্ক-ব্লুইশ গ্রে ওভারলে */}
            <div className="absolute inset-0 bg-[#525f72]/74 backdrop-blur-[1px]" />

            {/* মূল কন্টেন্ট কন্টেইনার */}
            <div className="relative z-10 flex w-full max-w-[420px] flex-col items-center">



                {/* সাদা লগইন কার্ড */}
                <div className="w-full rounded-xl bg-white px-8 py-10 shadow-2xl">

                    <div className="mb-8 flex flex-col items-center">
                        <h1 className="text-base font-bold tracking-wider text-slate-800 uppercase">
                            WELCOME
                        </h1>
                        <div className="mt-2 h-[3px] w-10 rounded-full bg-sky-800" />
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                        {/* Email / User Name ইনপুট */}
                        <div>
                            <div className="flex h-12 overflow-hidden rounded-md bg-slate-100 focus-within:ring-1 focus-within:ring-sky-800">
                                <div className="flex w-12 shrink-0 items-center justify-center bg-sky-800 text-white">
                                    <svg
                                        className="h-5 w-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                        />
                                    </svg>
                                </div>
                                <input
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="hr@company.com"
                                    className="w-full bg-transparent px-4 text-sm text-slate-700 placeholder-slate-400 outline-none"
                                    required
                                />
                            </div>
                            {errors.email && (
                                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                            )}
                        </div>

                        {/* Password ইনপুট */}
                        <div>
                            <div className="flex h-12 overflow-hidden rounded-md bg-slate-100 focus-within:ring-1 focus-within:ring-sky-800">
                                <div className="flex w-12 shrink-0 items-center justify-center bg-sky-800 text-white">
                                    <svg
                                        className="h-5 w-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                        />
                                    </svg>
                                </div>
                                <input
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Password"
                                    className="w-full bg-transparent px-4 text-sm text-slate-700 placeholder-slate-400 outline-none"
                                    required
                                />
                                {/* পাসওয়ার্ড দেখানোর/লুকানোর আইকন */}
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="px-3 text-slate-400 hover:text-slate-600 focus:outline-none"
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword ? (
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    ) : (
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="mt-1 text-xs text-red-500">{errors.password}</p>
                            )}
                        </div>

                        {/* login */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="mt-2 h-12 w-full rounded-md bg-sky-800 cursor-pointer text-sm font-semibold tracking-wider text-white uppercase shadow-sm transition hover:bg-sky-700  disabled:opacity-60"
                        >
                            {isSubmitting ? "SIGNING IN..." : "LOGIN"}
                        </button>
                    </form>


                </div>
            </div>
        </div>
    );
}
