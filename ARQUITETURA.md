# Arquitetura — Sistema de Gestão de Processos Jurídicos

---

## 1. Overview

### Descrição

Sistema web para escritórios de advocacia gerenciarem processos judiciais e extrajudiciais,
clientes, prazos, documentos, tarefas e financeiro, com controle de acesso por papel (sócio,
advogado, estagiário, administrativo) e trilha de auditoria completa.

### Capacidades principais

| Módulo | Capacidades |
|---|---|
| **Clientes** | Cadastro de pessoas físicas e jurídicas, histórico de processos, contatos e documentos |
| **Processos** | Abertura, acompanhamento de fases, partes envolvidas, tribunal/vara, número CNJ, status do processo |
| **Andamentos** | Registro de movimentações processuais (petições, audiências, despachos, sentenças) |
| **Prazos** | Agenda de prazos fatais e não-fatais, alertas automáticos por e-mail, painel de vencimentos |
| **Tarefas** | Atribuição de tarefas a advogados/estagiários, prioridade, status e prazo interno |
| **Documentos** | Upload e versionamento de peças processuais, contratos, procurações e laudos |
| **Financeiro** | Honorários (fixos e êxito), custas processuais, controle de pagamentos e inadimplência |
| **Usuários & RBAC** | Controle de acesso por papel; sócio vê tudo, advogado vê seus processos, estagiário acesso restrito |
| **Auditoria** | Log imutável de toda ação relevante no sistema |
| **Dashboard** | KPIs: processos ativos, prazos vencendo, receita do mês, tarefas pendentes |

### Stack tecnológico

- **Backend**: Node.js · Fastify · Prisma ORM · PostgreSQL
- **Frontend**: React · Vite · TypeScript · Tailwind CSS · shadcn/ui
- **Auth**: JWT (access token curto) + Refresh token rotativo
- **Storage**: S3-compatible (MinIO self-hosted ou AWS S3) para documentos
- **E-mail**: SMTP (nodemailer) para notificações de prazo
- **Documentação API**: Swagger + Scalar

---

## 2. Schema do Banco de Dados

> Banco de dados: **PostgreSQL**
> ORM: **Prisma**
> Convenção: PKs em CUID, timestamps em UTC

---

### 2.1 Enums

```prisma
enum UserRole {
  Socio        // acesso total
  Advogado     // acesso aos próprios processos
  Estagiario   // acesso restrito (leitura + tarefas)
  Administrativo // acesso ao módulo financeiro e clientes
}

enum PersonType {
  Fisica
  Juridica
}

enum ProcessStatus {
  Ativo
  Suspenso
  Arquivado
  Encerrado
}

enum ProcessPhase {
  Conhecimento
  Recursal
  Execucao
  Cautelar
  Extrajudicial
}

enum PartyRole {
  Autor
  Reu
  Terceiro
  Assistente
  Opoente
}

enum MovementType {
  Peticao
  Audiencia
  Despacho
  Sentenca
  Acordao
  Recurso
  Citacao
  Intimacao
  Outros
}

enum DeadlineType {
  Fatal      // prazo que extingue direito se perdido
  NaoFatal   // prazo relevante mas não extintivo
}

enum DeadlineStatus {
  Pendente
  Concluido
  Perdido
  Cancelado
}

enum TaskStatus {
  Aberta
  EmAndamento
  Concluida
  Cancelada
}

enum TaskPriority {
  Baixa
  Media
  Alta
  Urgente
}

enum FeeType {
  Fixo
  Exito
  Hora
  Misto
}

enum PaymentStatus {
  Pendente
  Parcial
  Pago
  Inadimplente
  Cancelado
}

enum ExpenseType {
  CustaProcessual
  Honorario
  Pericia
  Diligencia
  Outros
}

enum DocumentCategory {
  Peticao
  Contrato
  Procuracao
  Laudo
  Sentenca
  Outros
}

enum LogEvent {
  // Usuários
  UserCreated
  UserUpdated
  UserDeactivated
  UserLogin
  UserLogout
  // Clientes
  ClientCreated
  ClientUpdated
  // Processos
  ProcessCreated
  ProcessUpdated
  ProcessStatusChanged
  ProcessArchived
  // Andamentos
  MovementCreated
  MovementUpdated
  // Prazos
  DeadlineCreated
  DeadlineConcluded
  DeadlineLost
  // Tarefas
  TaskCreated
  TaskAssigned
  TaskCompleted
  // Documentos
  DocumentUploaded
  DocumentDeleted
  // Financeiro
  FeeCreated
  PaymentRegistered
  ExpenseCreated
}
```

---

### 2.2 Tabelas

#### `User` — Usuários do escritório

```prisma
model User {
  id           String     @id @default(cuid())
  name         String
  email        String     @unique
  passwordHash String
  role         UserRole   @default(Advogado)
  oabNumber    String?    // nº da OAB (opcional para estagiário/admin)
  isActive     Boolean    @default(true)
  createdAt    DateTime   @default(now())
  updatedAt    DateTime   @updatedAt

  // relacionamentos
  processes         Process[]          @relation("ResponsibleLawyer")
  assignedTasks     Task[]             @relation("AssignedTo")
  createdTasks      Task[]             @relation("CreatedBy")
  movements         ProcessMovement[]
  deadlines         Deadline[]
  refreshTokens     RefreshToken[]
  logs              Log[]

  @@index([email])
  @@index([role])
}
```

#### `RefreshToken` — Tokens rotativos

```prisma
model RefreshToken {
  id        String   @id @default(cuid())
  token     String   @unique
  userId    String
  expiresAt DateTime
  revokedAt DateTime?
  createdAt DateTime @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([token])
  @@index([userId])
}
```

#### `Client` — Clientes (PF e PJ)

```prisma
model Client {
  id           String     @id @default(cuid())
  type         PersonType
  // Pessoa Física
  cpf          String?    @unique
  birthDate    DateTime?
  // Pessoa Jurídica
  cnpj         String?    @unique
  companyName  String?    // razão social
  tradeName    String?    // nome fantasia
  // Comuns
  name         String     // nome completo ou nome fantasia
  email        String?    @unique
  phone        String?
  phone2       String?
  address      Json?      // { street, number, complement, neighborhood, city, state, zip }
  notes        String?
  isActive     Boolean    @default(true)
  createdAt    DateTime   @default(now())
  updatedAt    DateTime   @updatedAt

  // relacionamentos
  processes    Process[]
  contacts     ClientContact[]
  documents    Document[]      @relation("ClientDocuments")

  @@index([cpf])
  @@index([cnpj])
  @@index([name])
}
```

#### `ClientContact` — Contatos adicionais do cliente

```prisma
model ClientContact {
  id        String   @id @default(cuid())
  clientId  String
  name      String
  role      String?  // ex: "CFO", "Esposa", "Preposto"
  phone     String?
  email     String?
  createdAt DateTime @default(now())

  client Client @relation(fields: [clientId], references: [id], onDelete: Cascade)

  @@index([clientId])
}
```

#### `Process` — Processos jurídicos

```prisma
model Process {
  id              String        @id @default(cuid())
  cnjNumber       String?       @unique  // nº CNJ: 0000000-00.0000.0.00.0000
  internalCode    String        @unique  // código interno do escritório
  title           String        // descrição curta
  subject         String?       // assunto/matéria
  phase           ProcessPhase
  status          ProcessStatus @default(Ativo)
  court           String?       // tribunal (ex: TJSP, TRT2)
  courtBranch     String?       // vara / câmara
  distributedAt   DateTime?     // data de distribuição
  valueOfCause    Decimal?      @db.Decimal(15, 2)  // valor da causa
  notes           String?
  createdAt       DateTime      @default(now())
  updatedAt       DateTime      @updatedAt

  // chaves estrangeiras
  clientId        String
  responsibleId   String        // advogado responsável

  // relacionamentos
  client          Client          @relation(fields: [clientId], references: [id])
  responsible     User            @relation("ResponsibleLawyer", fields: [responsibleId], references: [id])
  parties         ProcessParty[]
  movements       ProcessMovement[]
  deadlines       Deadline[]
  tasks           Task[]
  documents       Document[]      @relation("ProcessDocuments")
  fees            Fee[]
  expenses        Expense[]
  logs            Log[]

  @@index([clientId])
  @@index([responsibleId])
  @@index([status])
  @@index([cnjNumber])
  @@index([status, responsibleId])
}
```

#### `ProcessParty` — Partes do processo (autor, réu, terceiros)

```prisma
model ProcessParty {
  id        String    @id @default(cuid())
  processId String
  role      PartyRole
  name      String
  cpfCnpj   String?
  lawyer    String?   // advogado da parte contrária
  createdAt DateTime  @default(now())

  process Process @relation(fields: [processId], references: [id], onDelete: Cascade)

  @@index([processId])
}
```

#### `ProcessMovement` — Andamentos processuais

```prisma
model ProcessMovement {
  id          String       @id @default(cuid())
  processId   String
  type        MovementType
  description String
  occurredAt  DateTime     // data do andamento no processo
  registeredBy String      // userId
  attachments Document[]   @relation("MovementDocuments")
  createdAt   DateTime     @default(now())
  updatedAt   DateTime     @updatedAt

  process     Process @relation(fields: [processId], references: [id], onDelete: Cascade)
  user        User    @relation(fields: [registeredBy], references: [id])

  @@index([processId, occurredAt])
  @@index([type])
}
```

#### `Deadline` — Prazos

```prisma
model Deadline {
  id          String         @id @default(cuid())
  processId   String
  assignedTo  String?        // userId responsável
  type        DeadlineType
  status      DeadlineStatus @default(Pendente)
  title       String
  description String?
  dueDate     DateTime
  alertDays   Int            @default(3) // alertar X dias antes
  concludedAt DateTime?
  createdAt   DateTime       @default(now())
  updatedAt   DateTime       @updatedAt

  process  Process @relation(fields: [processId], references: [id], onDelete: Cascade)
  assignee User?   @relation(fields: [assignedTo], references: [id])

  @@index([processId])
  @@index([dueDate, status])
  @@index([assignedTo, status])
}
```

#### `Task` — Tarefas internas

```prisma
model Task {
  id           String       @id @default(cuid())
  processId    String?      // opcional — tarefa pode ser avulsa
  title        String
  description  String?
  priority     TaskPriority @default(Media)
  status       TaskStatus   @default(Aberta)
  dueDate      DateTime?
  createdById  String
  assignedToId String?
  completedAt  DateTime?
  createdAt    DateTime     @default(now())
  updatedAt    DateTime     @updatedAt

  process    Process? @relation(fields: [processId], references: [id])
  createdBy  User     @relation("CreatedBy", fields: [createdById], references: [id])
  assignedTo User?    @relation("AssignedTo", fields: [assignedToId], references: [id])

  @@index([processId])
  @@index([assignedToId, status])
  @@index([dueDate, status])
}
```

#### `Document` — Documentos e peças processuais

```prisma
model Document {
  id          String           @id @default(cuid())
  category    DocumentCategory
  filename    String           // nome original
  storageKey  String           @unique  // chave no S3/MinIO
  mimeType    String
  sizeBytes   Int
  description String?
  version     Int              @default(1)
  // polimorfismo via campos opcionais
  processId   String?
  clientId    String?
  movementId  String?
  uploadedBy  String           // userId
  createdAt   DateTime         @default(now())

  process   Process?         @relation("ProcessDocuments", fields: [processId], references: [id])
  client    Client?          @relation("ClientDocuments", fields: [clientId], references: [id])
  movement  ProcessMovement? @relation("MovementDocuments", fields: [movementId], references: [id])

  @@index([processId])
  @@index([clientId])
  @@index([movementId])
}
```

#### `Fee` — Honorários

```prisma
model Fee {
  id            String        @id @default(cuid())
  processId     String
  type          FeeType
  description   String
  amount        Decimal       @db.Decimal(15, 2)
  successRate   Decimal?      @db.Decimal(5, 2)  // % em caso de êxito
  paymentStatus PaymentStatus @default(Pendente)
  dueDate       DateTime?
  paidAt        DateTime?
  paidAmount    Decimal?      @db.Decimal(15, 2)
  notes         String?
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt

  process  Process  @relation(fields: [processId], references: [id])
  payments Payment[]

  @@index([processId])
  @@index([paymentStatus])
}
```

#### `Payment` — Pagamentos de honorários

```prisma
model Payment {
  id          String   @id @default(cuid())
  feeId       String
  amount      Decimal  @db.Decimal(15, 2)
  paidAt      DateTime
  method      String?  // PIX, TED, boleto, etc.
  reference   String?  // comprovante / nº transação
  notes       String?
  createdAt   DateTime @default(now())

  fee Fee @relation(fields: [feeId], references: [id], onDelete: Cascade)

  @@index([feeId])
}
```

#### `Expense` — Custas e despesas processuais

```prisma
model Expense {
  id            String        @id @default(cuid())
  processId     String
  type          ExpenseType
  description   String
  amount        Decimal       @db.Decimal(15, 2)
  paymentStatus PaymentStatus @default(Pendente)
  paidAt        DateTime?
  receiptKey    String?       // chave S3 do comprovante
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt

  process Process @relation(fields: [processId], references: [id])

  @@index([processId])
  @@index([paymentStatus])
}
```

#### `Log` — Trilha de auditoria

```prisma
model Log {
  id        String   @id @default(cuid())
  event     LogEvent
  message   String
  meta      Json?    // dados adicionais (diff, IDs, etc.)
  createdAt DateTime @default(now())

  // actor e contexto (nullable)
  userId    String?
  processId String?

  user    User?    @relation(fields: [userId], references: [id])
  process Process? @relation(fields: [processId], references: [id])

  @@index([event, createdAt])
  @@index([userId])
  @@index([processId])
}
```

---

## 3. Diagrama de Relacionamentos (resumido)

```
User ─────────────────────────────────────────────────────────┐
  │ (responsável)                                               │
  ▼                                                             │
Process ──── ProcessParty (N partes)                           │
  │                                                             │
  ├──── ProcessMovement ──── Document (anexos)                 │
  │                                                             │
  ├──── Deadline (prazos) ──► User (assignee)                  │
  │                                                             │
  ├──── Task ──────────────► User (assignee / creator)         │
  │                                                             │
  ├──── Document (peças)                                       │
  │                                                             │
  ├──── Fee ──── Payment                                       │
  │                                                             │
  └──── Expense                                                │
                                                               │
Client ──── Process (1:N)                                      │
  ├──── ClientContact                                          │
  └──── Document                                               │
                                                               │
Log ──────────── User ─────────────────────────────────────────┘
     └────────── Process
```

---

## 4. Módulos e Rotas da API (planejamento)

| Prefixo | Módulo |
|---|---|
| `POST /auth/login` | Autenticação |
| `POST /auth/refresh` | Refresh token |
| `DELETE /auth/logout` | Logout |
| `GET/POST /users` | Gestão de usuários |
| `GET/POST/PATCH /clients` | Cadastro de clientes |
| `GET/POST/PATCH /processes` | Gestão de processos |
| `POST /processes/:id/movements` | Andamentos |
| `GET/POST/PATCH /deadlines` | Prazos |
| `GET/POST/PATCH /tasks` | Tarefas |
| `POST /documents/upload` | Upload de documentos |
| `GET /documents/:id/download` | Download seguro |
| `GET/POST /fees` | Honorários |
| `POST /fees/:id/payments` | Registrar pagamento |
| `GET/POST /expenses` | Despesas |
| `GET /dashboard` | KPIs consolidados |
| `GET /logs` | Auditoria (Sócio/Admin) |

---

## 5. Políticas de Acesso (RBAC)

| Recurso | Sócio | Advogado | Estagiário | Administrativo |
|---|---|---|---|---|
| Todos os processos | Leitura/Escrita | Apenas os seus | Apenas os seus (leitura) | Leitura |
| Criar/arquivar processo | Sim | Sim | Não | Não |
| Andamentos | Leitura/Escrita | Leitura/Escrita | Leitura | Não |
| Prazos | Total | Total (seus) | Leitura | Não |
| Tarefas | Total | Total (suas) | Próprias | Não |
| Documentos — upload | Sim | Sim | Sim | Sim |
| Documentos — deletar | Sim | Sim | Não | Não |
| Financeiro | Total | Leitura | Não | Total |
| Usuários | Total | Não | Não | Não |
| Logs de auditoria | Total | Não | Não | Não |

---

*Documento gerado em 2026-04-06*
