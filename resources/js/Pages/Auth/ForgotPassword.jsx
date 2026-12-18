import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Lupa Password" />

            {/* Icon Key Top Center */}
            <div className="flex justify-center mb-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                    </svg>
                </div>
            </div>

            {/* Title & Subtitle Typography */}
            <div className="text-center mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
                    Lupa Password?
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
                    Masukkan email Anda untuk menerima link reset password
                </p>
            </div>

            {status && (
                <div className="mb-4 text-xs font-semibold text-emerald-700 bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-center">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                {/* Field Email */}
                <div>
                    <InputLabel htmlFor="email" value="Email" className="text-slate-600 font-semibold text-xs mb-1.5 block" />
                    <div className="relative">
                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="w-full rounded-xl border-slate-200 bg-blue-50/40 text-slate-800 text-xs sm:text-sm font-medium focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-blue-600 py-3 px-3.5 pl-10 transition-all placeholder:text-slate-400"
                            autoComplete="username"
                            isFocused={true}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="nama@scheduly.com"
                        />
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                    </div>
                    <InputError message={errors.email} className="mt-1" />
                </div>

                {/* Submit Primary Button */}
                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-md shadow-blue-600/25 transition-all disabled:opacity-50"
                    >
                        {processing ? 'Mengirim...' : 'Kirim Link Reset Password'}
                    </button>
                </div>

                {/* Divider Line "atau" */}
                <div className="relative my-5">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-200" />
                    </div>
                    <div className="relative flex justify-center text-[11px]">
                        <span className="bg-slate-50 px-3 text-slate-400 font-medium">atau</span>
                    </div>
                </div>

                {/* Back to Login Button */}
                <div>
                    <Link
                        href={route('login')}
                        className="w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-blue-600 bg-blue-50/60 hover:bg-blue-100/80 border border-blue-200 transition-all flex items-center justify-center gap-2"
                    >
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span>Kembali ke halaman masuk</span>
                    </Link>
                </div>
            </form>

            {/* Footer Text */}
            <p className="mt-7 text-center text-[10px] text-slate-400 font-medium">
                &copy; {new Date().getFullYear()} Scheduly System. Hak Cipta Dilindungi Undang-Undang.
            </p>
        </GuestLayout>
    );
}