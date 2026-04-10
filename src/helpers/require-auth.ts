import { getSession } from '@/actions/get-session';
import { redirect } from 'next/navigation';

export const requireSession = async () => {
    const session = await getSession();
    if (!session) redirect('/auth');
};
