import AdminPageHeader from '@/Components/AdminPageHeader';
import RoleLayout from '@/Layouts/RoleLayout';
import { Head, usePage } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({ mustVerifyEmail, status }) {
    const { auth } = usePage().props;
    const isAdmin = auth.user?.role === 'admin';

    const pageHeader = (
        <AdminPageHeader
            section="PENGATURAN AKUN"
            title="Profil Saya"
            description="Kelola informasi akun dan kata sandi Anda."
        />
    );

    return (
        <RoleLayout header={isAdmin ? pageHeader : undefined}>
            <Head title="Profil Saya" />

            <div className={isAdmin ? 'space-y-6 p-6 font-sans sm:p-8' : 'space-y-6 font-sans'}>
                {!isAdmin && pageHeader}

                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
                    <UpdateProfileInformationForm
                        mustVerifyEmail={mustVerifyEmail}
                        status={status}
                        className="w-full"
                    />
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
                    <UpdatePasswordForm className="w-full" />
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
                    <DeleteUserForm className="w-full" />
                </div>
            </div>
        </RoleLayout>
    );
}