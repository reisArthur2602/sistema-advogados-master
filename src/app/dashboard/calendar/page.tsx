import { CalendarRoot } from '@/components/modules/calendar/calendar-root';
import type { CalendarDeadline } from '@/components/modules/calendar/calendar-types';

// Mock: prazos do usuário logado (simulando assignedTo === currentUser)
// Substituir por query Prisma: prisma.deadline.findMany({ where: { assignedTo: session.user.id } })
const today = new Date();
const d = (offsetDays: number) => {
    const dt = new Date(today);
    dt.setDate(dt.getDate() + offsetDays);
    return dt.toISOString();
};

const MOCK_DEADLINES: CalendarDeadline[] = [
    {
        id: '1',
        title: 'Prazo para contestação',
        type: 'Fatal',
        status: 'Pendente',
        dueDate: d(1),
        description: 'Apresentar contestação no prazo legal de 15 dias.',
        processTitle: 'Silva vs. Construtora ABC',
        processCode: 'JG-2024-001',
        alertDays: 3,
    },
    {
        id: '2',
        title: 'Protocolo de recurso de apelação',
        type: 'Fatal',
        status: 'Pendente',
        dueDate: d(3),
        description:
            'Protocolar recurso de apelação contra sentença de 1ª instância.',
        processTitle: 'Empresa XYZ Ltda vs. União Federal',
        processCode: 'JG-2024-002',
        alertDays: 5,
    },
    {
        id: '3',
        title: 'Audiência de conciliação',
        type: 'NaoFatal',
        status: 'Pendente',
        dueDate: d(0),
        description: 'Audiência de conciliação designada pelo juízo.',
        processTitle: 'Costa vs. Banco Nacional',
        processCode: 'JG-2024-003',
        alertDays: 2,
    },
    {
        id: '4',
        title: 'Entrega de memoriais finais',
        type: 'Fatal',
        status: 'Concluido',
        dueDate: d(-5),
        processTitle: 'Monteiro vs. Seguros Bravura',
        processCode: 'JG-2024-004',
        alertDays: 3,
    },
    {
        id: '5',
        title: 'Juntada de documentos',
        type: 'NaoFatal',
        status: 'Concluido',
        dueDate: d(-2),
        processTitle: 'Silva vs. Construtora ABC',
        processCode: 'JG-2024-001',
        alertDays: 1,
    },
    {
        id: '6',
        title: 'Prazo para embargos de declaração',
        type: 'Fatal',
        status: 'Perdido',
        dueDate: d(-10),
        description: 'Prazo para oposição de embargos de declaração.',
        processTitle: 'Faria & Cia vs. Prefeitura',
        processCode: 'JG-2023-087',
        alertDays: 3,
    },
    {
        id: '7',
        title: 'Pagamento de custas processuais',
        type: 'NaoFatal',
        status: 'Pendente',
        dueDate: d(7),
        processTitle: 'Empresa XYZ Ltda vs. União Federal',
        processCode: 'JG-2024-002',
        alertDays: 2,
    },
    {
        id: '8',
        title: 'Perícia contábil — data-base',
        type: 'NaoFatal',
        status: 'Pendente',
        dueDate: d(14),
        description: 'Data-base para apresentação de quesitos ao perito.',
        processTitle: 'Costa vs. Banco Nacional',
        processCode: 'JG-2024-003',
        alertDays: 5,
    },
    {
        id: '9',
        title: 'Impugnação ao cumprimento de sentença',
        type: 'Fatal',
        status: 'Pendente',
        dueDate: d(10),
        processTitle: 'Monteiro vs. Seguros Bravura',
        processCode: 'JG-2024-004',
        alertDays: 3,
    },
    {
        id: '10',
        title: 'Recurso especial',
        type: 'Fatal',
        status: 'Cancelado',
        dueDate: d(-3),
        processTitle: 'Faria & Cia vs. Prefeitura',
        processCode: 'JG-2023-087',
        alertDays: 5,
    },
];

export default function CalendarPage() {
    return (
        <div className="flex h-[calc(100vh-3.5rem)] flex-col gap-4 ">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-foreground">
                        Agenda
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Seus prazos e compromissos processuais
                    </p>
                </div>
            </div>

            <div className="min-h-0 flex-1">
                <CalendarRoot deadlines={MOCK_DEADLINES} />
            </div>
        </div>
    );
}
