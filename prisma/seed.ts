import { prisma } from '@/infra/db/prisma';
import bcrypt from 'bcryptjs';
import {
    DeadlineType,
    FeeType,
    MovementType,
    PartyRole,
    PersonType,
    ProcessPhase,
    ProcessStatus,
    TaskPriority,
    UserRole,
} from '../generated/prisma/enums';

async function main() {
    console.log('Seeding database...');

    // ─── Users ────────────────────────────────────────────────────────────────

    const passwordHash = await bcrypt.hash('senha123', 10);

    const socio = await prisma.user.upsert({
        where: { email: 'socio@escritorio.com' },
        update: {},
        create: {
            name: 'Carlos Andrade',
            email: 'socio@escritorio.com',
            passwordHash,
            role: UserRole.Socio,
            oabNumber: 'OAB/SP 12345',
        },
    });

    const advogado = await prisma.user.upsert({
        where: { email: 'advogado@escritorio.com' },
        update: {},
        create: {
            name: 'Fernanda Lima',
            email: 'advogado@escritorio.com',
            passwordHash,
            role: UserRole.Advogado,
            oabNumber: 'OAB/SP 67890',
        },
    });

    const estagiario = await prisma.user.upsert({
        where: { email: 'estagiario@escritorio.com' },
        update: {},
        create: {
            name: 'João Melo',
            email: 'estagiario@escritorio.com',
            passwordHash,
            role: UserRole.Estagiario,
        },
    });

    console.log(
        `Users created: ${socio.name}, ${advogado.name}, ${estagiario.name}`
    );

    // ─── Clients ──────────────────────────────────────────────────────────────

    const clientePF = await prisma.client.upsert({
        where: { cpf: '123.456.789-00' },
        update: {},
        create: {
            type: PersonType.Fisica,
            name: 'Roberto Silva',
            cpf: '123.456.789-00',
            birthDate: new Date('1980-05-15'),
            email: 'roberto.silva@email.com',
            phone: '(11) 91234-5678',
            address: {
                logradouro: 'Rua das Flores',
                numero: '123',
                bairro: 'Centro',
                cidade: 'São Paulo',
                estado: 'SP',
                cep: '01310-100',
            },
        },
    });

    const clientePJ = await prisma.client.upsert({
        where: { cnpj: '12.345.678/0001-90' },
        update: {},
        create: {
            type: PersonType.Juridica,
            name: 'Construtora Horizonte Ltda',
            cnpj: '12.345.678/0001-90',
            companyName: 'Construtora Horizonte Ltda',
            tradeName: 'Horizonte',
            email: 'contato@horizonte.com.br',
            phone: '(11) 3456-7890',
            address: {
                logradouro: 'Av. Paulista',
                numero: '1000',
                complemento: 'Sala 501',
                bairro: 'Bela Vista',
                cidade: 'São Paulo',
                estado: 'SP',
                cep: '01310-200',
            },
            contacts: {
                create: [
                    {
                        name: 'Marcos Pereira',
                        role: 'Diretor Financeiro',
                        phone: '(11) 91234-0001',
                        email: 'marcos@horizonte.com.br',
                    },
                ],
            },
        },
    });

    console.log(`Clients created: ${clientePF.name}, ${clientePJ.name}`);

    // ─── Processes ────────────────────────────────────────────────────────────

    const process1 = await prisma.process.upsert({
        where: { internalCode: 'ADV-2024-001' },
        update: {},
        create: {
            internalCode: 'ADV-2024-001',
            cnjNumber: '0001234-56.2024.8.26.0100',
            title: 'Ação de Cobrança - Roberto Silva x Banco Nacional',
            subject: 'Revisão contratual e cobrança de valores indevidos',
            phase: ProcessPhase.Conhecimento,
            status: ProcessStatus.Ativo,
            court: 'TJSP',
            courtBranch: '5ª Vara Cível do Foro Central',
            distributedAt: new Date('2024-03-10'),
            valueOfCause: 45000.0,
            clientId: clientePF.id,
            responsibleId: advogado.id,
            parties: {
                create: [
                    {
                        role: PartyRole.Autor,
                        name: 'Roberto Silva',
                        cpfCnpj: '123.456.789-00',
                        lawyer: 'Fernanda Lima - OAB/SP 67890',
                    },
                    {
                        role: PartyRole.Reu,
                        name: 'Banco Nacional S.A.',
                        cpfCnpj: '00.000.000/0001-00',
                        lawyer: 'Dr. Paulo Saraiva - OAB/SP 11111',
                    },
                ],
            },
        },
    });

    const process2 = await prisma.process.upsert({
        where: { internalCode: 'ADV-2024-002' },
        update: {},
        create: {
            internalCode: 'ADV-2024-002',
            cnjNumber: '0009876-12.2024.8.26.0100',
            title: 'Construtora Horizonte x Empreiteira Sul - Inadimplemento Contratual',
            subject: 'Rescisão contratual e perdas e danos',
            phase: ProcessPhase.Conhecimento,
            status: ProcessStatus.Ativo,
            court: 'TJSP',
            courtBranch: '2ª Vara Empresarial',
            distributedAt: new Date('2024-06-20'),
            valueOfCause: 320000.0,
            clientId: clientePJ.id,
            responsibleId: socio.id,
            parties: {
                create: [
                    {
                        role: PartyRole.Autor,
                        name: 'Construtora Horizonte Ltda',
                        cpfCnpj: '12.345.678/0001-90',
                        lawyer: 'Carlos Andrade - OAB/SP 12345',
                    },
                    {
                        role: PartyRole.Reu,
                        name: 'Empreiteira Sul Ltda',
                        cpfCnpj: '98.765.432/0001-10',
                        lawyer: 'Dra. Ana Costa - OAB/SP 22222',
                    },
                ],
            },
        },
    });

    console.log(
        `Processes created: ${process1.internalCode}, ${process2.internalCode}`
    );

    // ─── Movements ────────────────────────────────────────────────────────────

    await prisma.processMovement.createMany({
        skipDuplicates: true,
        data: [
            {
                processId: process1.id,
                type: MovementType.Peticao,
                description:
                    'Petição inicial protocolada com todos os documentos necessários.',
                occurredAt: new Date('2024-03-10'),
                registeredBy: advogado.id,
            },
            {
                processId: process1.id,
                type: MovementType.Citacao,
                description: 'Réu citado por oficial de justiça.',
                occurredAt: new Date('2024-04-05'),
                registeredBy: advogado.id,
            },
            {
                processId: process2.id,
                type: MovementType.Peticao,
                description:
                    'Petição inicial distribuída na 2ª Vara Empresarial.',
                occurredAt: new Date('2024-06-20'),
                registeredBy: socio.id,
            },
            {
                processId: process2.id,
                type: MovementType.Despacho,
                description: 'Despacho determinando citação da parte ré.',
                occurredAt: new Date('2024-07-01'),
                registeredBy: socio.id,
            },
        ],
    });

    // ─── Deadlines ────────────────────────────────────────────────────────────

    await prisma.deadline.createMany({
        skipDuplicates: true,
        data: [
            {
                processId: process1.id,
                assignedTo: advogado.id,
                type: DeadlineType.Fatal,
                title: 'Prazo para réplica',
                description: 'Apresentar réplica à contestação do banco.',
                dueDate: new Date('2026-05-10'),
                alertDays: 5,
            },
            {
                processId: process2.id,
                assignedTo: socio.id,
                type: DeadlineType.NaoFatal,
                title: 'Audiência de conciliação',
                description:
                    'Participar da audiência de conciliação designada.',
                dueDate: new Date('2026-04-25'),
                alertDays: 7,
            },
        ],
    });

    // ─── Tasks ────────────────────────────────────────────────────────────────

    await prisma.task.createMany({
        skipDuplicates: true,
        data: [
            {
                processId: process1.id,
                title: 'Analisar contestação do banco',
                description:
                    'Revisar todos os pontos da contestação e preparar réplica.',
                priority: TaskPriority.Alta,
                createdById: advogado.id,
                assignedToId: advogado.id,
                dueDate: new Date('2026-04-20'),
            },
            {
                processId: process2.id,
                title: 'Organizar documentação contratual',
                description:
                    'Reunir todos os contratos e aditivos para instrução do processo.',
                priority: TaskPriority.Media,
                createdById: socio.id,
                assignedToId: estagiario.id,
                dueDate: new Date('2026-04-15'),
            },
            {
                title: 'Atualizar cadastro de clientes',
                description:
                    'Verificar e atualizar dados de contato de todos os clientes ativos.',
                priority: TaskPriority.Baixa,
                createdById: socio.id,
                assignedToId: estagiario.id,
            },
        ],
    });

    // ─── Fees ─────────────────────────────────────────────────────────────────

    await prisma.fee.createMany({
        skipDuplicates: true,
        data: [
            {
                processId: process1.id,
                type: FeeType.Misto,
                description: 'Honorários advocatícios - fixo + êxito 20%',
                amount: 5000.0,
                successRate: 20.0,
                dueDate: new Date('2026-05-01'),
            },
            {
                processId: process2.id,
                type: FeeType.Hora,
                description:
                    'Honorários por hora trabalhada - contrato empresarial',
                amount: 15000.0,
                dueDate: new Date('2026-04-30'),
            },
        ],
    });

    console.log('Movements, deadlines, tasks and fees created.');
    console.log('Seed completed successfully!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
