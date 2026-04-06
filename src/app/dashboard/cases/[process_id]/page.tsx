import { CaseDetailHeader } from '@/components/modules/case/case-detail-header';
import { CaseDetailInfoCard } from '@/components/modules/case/case-detail-info-card';
import { CaseDetailTabs } from '@/components/modules/case/case-detail-tabs';
import type { Case } from '@/components/modules/cases/cases-table';
import { notFound } from 'next/navigation';

// Mock compartilhado — substituir por prisma.process.findUnique({ where: { id } })
const MOCK_CASES: (Case & {
    subject?: string | null;
    courtBranch?: string | null;
    valueOfCause?: string | null;
    notes?: string | null;
    parties: {
        name: string;
        role: string;
        cpfCnpj?: string | null;
        lawyer?: string | null;
    }[];
})[] = [
    {
        id: 'cld001',
        internalCode: 'JG-2024-001',
        title: 'Rescisão Contratual c/c Danos Morais',
        cnjNumber: '1234567-89.2024.8.26.0100',
        phase: 'Conhecimento',
        status: 'Ativo',
        court: 'TJSP',
        courtBranch: '3ª Vara Cível',
        subject: 'Direito Civil — Responsabilidade Contratual',
        clientName: 'Empresa Alpha Ltda.',
        responsibleName: 'Fernanda Costa',
        distributedAt: '2024-02-10T00:00:00Z',
        valueOfCause: 'R$ 120.000,00',
        notes: null,
        parties: [
            {
                name: 'Empresa Alpha Ltda.',
                role: 'Autor',
                cpfCnpj: '00.000.000/0001-00',
                lawyer: 'Fernanda Costa',
            },
            {
                name: 'Fornecedor XYZ S.A.',
                role: 'Reu',
                cpfCnpj: '11.111.111/0001-11',
                lawyer: 'Dr. Paulo Souza',
            },
        ],
    },
    {
        id: 'cld002',
        internalCode: 'JG-2024-002',
        title: 'Execução de Título Extrajudicial',
        cnjNumber: '9876543-21.2024.5.02.0001',
        phase: 'Execucao',
        status: 'Ativo',
        court: 'TRT2',
        courtBranch: '1ª Vara do Trabalho',
        subject: 'Direito do Trabalho — Verbas Rescisórias',
        clientName: 'Carlos Rodrigues',
        responsibleName: 'Rodrigo Mendes',
        distributedAt: '2024-04-22T00:00:00Z',
        valueOfCause: 'R$ 45.000,00',
        notes: 'Cliente aguarda acordo extrajudicial antes de prosseguir com a execução.',
        parties: [
            {
                name: 'Carlos Rodrigues',
                role: 'Autor',
                cpfCnpj: '222.222.222-22',
                lawyer: 'Rodrigo Mendes',
            },
            {
                name: 'Transportadora Beta Ltda.',
                role: 'Reu',
                cpfCnpj: '33.333.333/0001-33',
                lawyer: 'Dra. Carla Lima',
            },
        ],
    },
    {
        id: 'cld003',
        internalCode: 'JG-2023-015',
        title: 'Ação de Indenização por Acidente de Trabalho',
        cnjNumber: null,
        phase: 'Recursal',
        status: 'Suspenso',
        court: 'TRT2',
        courtBranch: '5ª Turma',
        subject: 'Direito do Trabalho — Acidente de Trabalho',
        clientName: 'João Silva',
        responsibleName: 'Fernanda Costa',
        distributedAt: '2023-08-05T00:00:00Z',
        valueOfCause: 'R$ 80.000,00',
        notes: null,
        parties: [
            {
                name: 'João Silva',
                role: 'Autor',
                cpfCnpj: '444.444.444-44',
                lawyer: 'Fernanda Costa',
            },
            {
                name: 'Indústria Gama S.A.',
                role: 'Reu',
                cpfCnpj: '55.555.555/0001-55',
                lawyer: 'Dr. Felipe Ramos',
            },
        ],
    },
    {
        id: 'cld004',
        internalCode: 'JG-2023-008',
        title: 'Divórcio Litigioso com Partilha de Bens',
        cnjNumber: '1111111-11.2023.8.26.0200',
        phase: 'Conhecimento',
        status: 'Encerrado',
        court: 'TJSP',
        courtBranch: '2ª Vara de Família',
        subject: 'Direito de Família — Dissolução da Sociedade Conjugal',
        clientName: 'Ana Pereira',
        responsibleName: 'Rodrigo Mendes',
        distributedAt: '2023-03-15T00:00:00Z',
        valueOfCause: 'R$ 350.000,00',
        notes: null,
        parties: [
            {
                name: 'Ana Pereira',
                role: 'Autor',
                cpfCnpj: '666.666.666-66',
                lawyer: 'Rodrigo Mendes',
            },
            {
                name: 'Pedro Pereira',
                role: 'Reu',
                cpfCnpj: '777.777.777-77',
                lawyer: 'Dra. Marta Dias',
            },
        ],
    },
    {
        id: 'cld005',
        internalCode: 'JG-2024-007',
        title: 'Assessoria Contratual — Revisão de Acordo',
        cnjNumber: null,
        phase: 'Extrajudicial',
        status: 'Ativo',
        court: null,
        courtBranch: null,
        subject: 'Direito Empresarial — Contratos',
        clientName: 'Beta Comércio S.A.',
        responsibleName: 'Fernanda Costa',
        distributedAt: null,
        valueOfCause: null,
        notes: 'Revisão de contrato de distribuição exclusiva.',
        parties: [],
    },
    {
        id: 'cld006',
        internalCode: 'JG-2024-010',
        title: 'Mandado de Segurança — Licitação',
        cnjNumber: '2222222-33.2024.8.26.0000',
        phase: 'Cautelar',
        status: 'Ativo',
        court: 'TJSP',
        courtBranch: '1ª Câmara de Direito Público',
        subject: 'Direito Administrativo — Licitação',
        clientName: 'Empresa Alpha Ltda.',
        responsibleName: 'Rodrigo Mendes',
        distributedAt: '2024-06-01T00:00:00Z',
        valueOfCause: 'R$ 200.000,00',
        notes: null,
        parties: [
            {
                name: 'Empresa Alpha Ltda.',
                role: 'Impetrante',
                cpfCnpj: '00.000.000/0001-00',
                lawyer: 'Rodrigo Mendes',
            },
            {
                name: 'Município de São Paulo',
                role: 'Impetrado',
                cpfCnpj: null,
                lawyer: 'Procuradoria Municipal',
            },
        ],
    },
];

type Props = {
    params: Promise<{ process_id: string }>;
};

export default async function CasePage({ params }: Props) {
    const { process_id } = await params;
    const process = MOCK_CASES.find((c) => c.id === process_id);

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
        { label: 'Valor da causa', value: process.valueOfCause },
        { label: 'Observações', value: process.notes },
    ];

    const involvedFields = [
        { label: 'Cliente', value: process.clientName },
        { label: 'Advogado responsável', value: process.responsibleName },
    ];

    return (
        <div className="flex flex-col gap-6">
            <CaseDetailHeader
                title={process.title}
                internalCode={process.internalCode}
                cnjNumber={process.cnjNumber}
                status={process.status}
                phase={process.phase}
            />

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                {/* Informações do processo */}
                <div className="lg:col-span-2">
                    <CaseDetailInfoCard
                        title="Dados do processo"
                        fields={processFields}
                    />
                </div>

                {/* Envolvidos */}
                <CaseDetailInfoCard
                    title="Envolvidos"
                    fields={involvedFields}
                />
            </div>

            {/* Abas: Andamentos, Prazos, Tarefas, Partes, Documentos, Financeiro */}
            <CaseDetailTabs processId={process_id} />
        </div>
    );
}
