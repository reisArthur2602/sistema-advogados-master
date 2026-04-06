import { CasesStatsCards } from '@/components/modules/cases/cases-stats-cards';
import { CasesTable, type Case } from '@/components/modules/cases/cases-table';
import { CasesNewButton } from '@/components/modules/cases/cases-new-button';

// Dados mock — substituir por query Prisma quando o banco estiver disponível
const MOCK_CASES: Case[] = [
    {
        id: 'cld001',
        internalCode: 'JG-2024-001',
        title: 'Rescisão Contratual c/c Danos Morais',
        cnjNumber: '1234567-89.2024.8.26.0100',
        phase: 'Conhecimento',
        status: 'Ativo',
        court: 'TJSP',
        clientName: 'Empresa Alpha Ltda.',
        responsibleName: 'Fernanda Costa',
        distributedAt: '2024-02-10T00:00:00Z',
    },
    {
        id: 'cld002',
        internalCode: 'JG-2024-002',
        title: 'Execução de Título Extrajudicial',
        cnjNumber: '9876543-21.2024.5.02.0001',
        phase: 'Execucao',
        status: 'Ativo',
        court: 'TRT2',
        clientName: 'Carlos Rodrigues',
        responsibleName: 'Rodrigo Mendes',
        distributedAt: '2024-04-22T00:00:00Z',
    },
    {
        id: 'cld003',
        internalCode: 'JG-2023-015',
        title: 'Ação de Indenização por Acidente de Trabalho',
        cnjNumber: null,
        phase: 'Recursal',
        status: 'Suspenso',
        court: 'TRT2',
        clientName: 'João Silva',
        responsibleName: 'Fernanda Costa',
        distributedAt: '2023-08-05T00:00:00Z',
    },
    {
        id: 'cld004',
        internalCode: 'JG-2023-008',
        title: 'Divórcio Litigioso com Partilha de Bens',
        cnjNumber: '1111111-11.2023.8.26.0200',
        phase: 'Conhecimento',
        status: 'Encerrado',
        court: 'TJSP',
        clientName: 'Ana Pereira',
        responsibleName: 'Rodrigo Mendes',
        distributedAt: '2023-03-15T00:00:00Z',
    },
    {
        id: 'cld005',
        internalCode: 'JG-2024-007',
        title: 'Assessoria Contratual — Revisão de Acordo',
        cnjNumber: null,
        phase: 'Extrajudicial',
        status: 'Ativo',
        court: null,
        clientName: 'Beta Comércio S.A.',
        responsibleName: 'Fernanda Costa',
        distributedAt: null,
    },
    {
        id: 'cld006',
        internalCode: 'JG-2024-010',
        title: 'Mandado de Segurança — Licitação',
        cnjNumber: '2222222-33.2024.8.26.0000',
        phase: 'Cautelar',
        status: 'Ativo',
        court: 'TJSP',
        clientName: 'Empresa Alpha Ltda.',
        responsibleName: 'Rodrigo Mendes',
        distributedAt: '2024-06-01T00:00:00Z',
    },
];

function computeStats(cases: Case[]) {
    return {
        total: cases.length,
        ativos: cases.filter((c) => c.status === 'Ativo').length,
        suspensos: cases.filter((c) => c.status === 'Suspenso').length,
        encerrados: cases.filter((c) => c.status === 'Encerrado' || c.status === 'Arquivado').length,
    };
}

export default function CasesPage() {
    const cases = MOCK_CASES;
    const stats = computeStats(cases);

    return (
        <div className="flex flex-col gap-6">
            {/* Cabeçalho */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-foreground">Processos</h1>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                        Acompanhe e gerencie os processos do escritório
                    </p>
                </div>
                <CasesNewButton />
            </div>

            {/* KPIs */}
            <CasesStatsCards {...stats} />

            {/* Tabela */}
            <CasesTable cases={cases} />
        </div>
    );
}
