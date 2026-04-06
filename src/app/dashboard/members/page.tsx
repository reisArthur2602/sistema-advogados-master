import { MembersStatsCards } from '@/components/modules/members/members-stats-cards';
import { MembersTable, type Member } from '@/components/modules/members/members-table';
import { MembersInviteButton } from '@/components/modules/members/members-invite-button';

// Dados mock — substituir por query Prisma quando o banco estiver disponível
const MOCK_MEMBERS: Member[] = [
    {
        id: 'cld001',
        name: 'Rodrigo Mendes',
        email: 'rodrigo@jurisgest.com.br',
        role: 'Socio',
        oabNumber: 'SP 123.456',
        isActive: true,
        createdAt: '2023-03-10T00:00:00Z',
    },
    {
        id: 'cld002',
        name: 'Fernanda Costa',
        email: 'fernanda@jurisgest.com.br',
        role: 'Advogado',
        oabNumber: 'SP 654.321',
        isActive: true,
        createdAt: '2023-06-15T00:00:00Z',
    },
    {
        id: 'cld003',
        name: 'Lucas Almeida',
        email: 'lucas@jurisgest.com.br',
        role: 'Estagiario',
        oabNumber: null,
        isActive: true,
        createdAt: '2024-01-20T00:00:00Z',
    },
    {
        id: 'cld004',
        name: 'Camila Rocha',
        email: 'camila@jurisgest.com.br',
        role: 'Administrativo',
        oabNumber: null,
        isActive: true,
        createdAt: '2024-03-05T00:00:00Z',
    },
    {
        id: 'cld005',
        name: 'Bruno Teixeira',
        email: 'bruno@jurisgest.com.br',
        role: 'Advogado',
        oabNumber: 'RJ 789.012',
        isActive: false,
        createdAt: '2023-09-01T00:00:00Z',
    },
];

function computeStats(members: Member[]) {
    return {
        total: members.length,
        socios: members.filter((m) => m.role === 'Socio').length,
        advogados: members.filter((m) => m.role === 'Advogado').length,
        estagiarios: members.filter((m) => m.role === 'Estagiario').length,
        administrativos: members.filter((m) => m.role === 'Administrativo').length,
    };
}

export default function MembersPage() {
    const members = MOCK_MEMBERS;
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
                <MembersInviteButton />
            </div>

            {/* KPIs */}
            <MembersStatsCards {...stats} />

            {/* Tabela */}
            <MembersTable members={members} />
        </div>
    );
}
