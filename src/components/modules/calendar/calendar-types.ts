export type CalendarDeadline = {
    id: string;
    title: string;
    type: 'Fatal' | 'NaoFatal';
    status: 'Pendente' | 'Concluido' | 'Perdido' | 'Cancelado';
    dueDate: string; // ISO string
    description?: string | null;
    processTitle: string;
    processCode: string;
    alertDays: number;
};

export type CalendarView = 'month' | 'week' | 'day';
