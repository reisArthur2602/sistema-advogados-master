import { getProcesses } from '@/actions/get-processes';
import { CasesStatsCards } from './cases-stats-cards';
import { CasesTable, type Case } from './cases-table';

function computeStats(cases: Case[]) {
    return {
        total: cases.length,
        ativos: cases.filter((c) => c.status === 'Ativo').length,
        suspensos: cases.filter((c) => c.status === 'Suspenso').length,
        encerrados: cases.filter((c) => c.status === 'Encerrado' || c.status === 'Arquivado').length,
    };
}

export async function CasesContent() {
    const raw = await getProcesses();

    const cases: Case[] = raw.map((p) => ({
        id: p.id,
        internalCode: p.internalCode,
        title: p.title,
        cnjNumber: p.cnjNumber,
        phase: p.phase,
        status: p.status,
        court: p.court,
        clientName: p.client.name,
        responsibleName: p.responsible.name,
        distributedAt: p.distributedAt?.toISOString() ?? null,
    }));

    const stats = computeStats(cases);

    return (
        <>
            <CasesStatsCards {...stats} />
            <CasesTable cases={cases} />
        </>
    );
}
