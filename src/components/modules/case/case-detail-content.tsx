import { getProcess } from '@/actions/get-process';
import { notFound } from 'next/navigation';
import { CaseDetailHeader } from './case-detail-header';
import { CaseDetailInfoCard } from './case-detail-info-card';

type Props = { processId: string };

export async function CaseDetailContent({ processId }: Props) {
    const process = await getProcess(processId);

    if (!process) notFound();

    const processFields = [
        { label: 'Código interno', value: process.internalCode },
        { label: 'Nº CNJ', value: process.cnjNumber },
        { label: 'Tribunal', value: process.court },
        { label: 'Vara / Câmara', value: process.courtBranch },
        { label: 'Assunto / Matéria', value: process.subject },
        {
            label: 'Data de distribuição',
            value: process.distributedAt
                ? new Date(process.distributedAt).toLocaleDateString('pt-BR')
                : null,
        },
        {
            label: 'Valor da causa',
            value: process.valueOfCause
                ? Number(process.valueOfCause).toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                  })
                : null,
        },
        { label: 'Observações', value: process.notes },
    ];

    const involvedFields = [
        { label: 'Cliente', value: process.client.name },
        { label: 'Advogado responsável', value: process.responsible.name },
    ];

    return (
        <>
            <CaseDetailHeader
                title={process.title}
                internalCode={process.internalCode}
                cnjNumber={process.cnjNumber}
                status={process.status}
                phase={process.phase}
            />

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <CaseDetailInfoCard
                        title="Dados do processo"
                        fields={processFields}
                    />
                </div>
                <CaseDetailInfoCard
                    title="Envolvidos"
                    fields={involvedFields}
                />
            </div>
        </>
    );
}
