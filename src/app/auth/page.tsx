import { getSession } from '@/actions/get-session';
import { AuthBrandPanel } from '@/components/modules/auth/auth-brand-panel';
import { LoginForm } from '@/components/modules/auth/login-form';
import { redirect } from 'next/navigation';

const AuthPage = async () => {
    const session = await getSession();
    if (session) redirect('/dashboard');
    
    return (
        <main className="min-h-dvh grid lg:grid-cols-2">
            <AuthBrandPanel />
            <LoginForm />
        </main>
    );
};

export default AuthPage;
