import { AuthBrandPanel } from '@/components/modules/auth/auth-brand-panel';
import { LoginForm } from '@/components/modules/auth/login-form';

const AuthPage = () => {
    return (
        <main className="min-h-dvh grid lg:grid-cols-2">
            <AuthBrandPanel />
            <LoginForm />
        </main>
    );
};

export default AuthPage;
