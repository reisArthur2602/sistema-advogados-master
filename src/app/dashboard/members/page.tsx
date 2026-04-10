import { getMembers } from '@/actions/get-members';
import { MembersStatsCards } from '@/components/modules/members/members-stats-cards';
import { MembersTable, type Member } from '@/components/modules/members/members-table';
import { MembersCreateForm } from '@/components/modules/members/members-create-form';

function computeStats(members: Member[]) {
    return {
        total: members.length,
        socios: members.filter((m) => m.role === 'Socio').length,
        advogados: members.filter((m) => m.role === 'Advogado').length,
        estagiarios: members.filter((m) => m.role === 'Estagiario').length,
        administrativos: members.filter((m) => m.role === 'Administrativo').length,
    };
}

export default async function MembersPage() {
    const raw = await getMembers();
    const members: Member[] = raw.map((m) => ({
        ...m,
        createdAt: m.createdAt.toISOString(),
    }));
    const stats = computeStats(members);

    return (
        <div className="flex flex-col gap-6">
            {/* Cabeçalho */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-foreground">Membros</h1>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                        Gerencie os usuários e papéis do escritório
                    </p>
                </div>
                <MembersCreateForm />
            </div>

            {/* KPIs */}
            <MembersStatsCards {...stats} />

            {/* Tabela */}
            <MembersTable members={members} />
        </div>
    );
}
