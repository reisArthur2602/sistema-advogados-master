import { getClients } from '@/actions/get-clients';
import { getMembers } from '@/actions/get-members';
import { CasesNewForm } from './cases-new-form';

export async function CasesNewFormLoader() {
    const [clients, members] = await Promise.all([getClients(), getMembers()]);

    return (
        <CasesNewForm
            clients={clients.map((c) => ({ id: c.id, name: c.name }))}
            members={members.map((m) => ({ id: m.id, name: m.name }))}
        />
    );
}
