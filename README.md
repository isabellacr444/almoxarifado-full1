# Almoxarifado-SGM

## Descrição Geral

O Almoxarifado-SGM é uma aplicação web moderna desenvolvida com Next.js, React 18, TypeScript e TailwindCSS, voltada ao gerenciamento de estoque e controle de almoxarifado.

Seu principal objetivo é oferecer uma interface simples, responsiva e segura para:

- controlar produtos e suas quantidades em estoque,

- registrar entradas e saídas de materiais,

- gerenciar usuários com diferentes níveis de acesso,

e gerar relatórios gerenciais em tempo real.

---

## Tecnologias Utilizadas

- **Frontend:** React 18, Next.js 14, TypeScript, TailwindCSS
- **Backend:** Next.js API Routes
- **Banco de Dados:** (Substituir pela tecnologia usada, ex.: PostgreSQL, MongoDB)
- **Autenticação:** JWT (JSON Web Tokens)
- **Ferramentas de Desenvolvimento:** Node.js 18+, npm 

---

## Estrutura do Projeto

almoxarifado-full/
├─ app/
│ ├─ api/
│ │ ├─ auth/
│ │ │ └─ route.ts
│ │ ├─ products/
│ │ │ └─ route.ts
│ │ └─ ...
│ ├─ pages/
│ │ ├─ index.tsx
│ │ └─ ...
├─ components/
├─ styles/
├─ public/
├─ .next/
├─ package.json
├─ tsconfig.json
└─ next.config.js

---

## Diagrama de Classes (Simplificado)

```text
+-----------------+
|     Usuario     |
+-----------------+
| - id: string    |
| - nome: string  |
| - email: string |
| - senha: string |
+-----------------+
| +login()        |
| +logout()       |
+-----------------+

        ▲
        |
        |
+-----------------+
|    Produto      |
+-----------------+
| - id: string    |
| - nome: string  |
| - descricao: string |
| - quantidade: number |
| - valorUnitario: number |
+-----------------+
| +adicionar()    |
| +remover()      |
| +atualizar()    |
+-----------------+

+-----------------+
|     Estoque     |
+-----------------+
| - id: string    |
| - produtos: Produto[] |
+-----------------+
| +entrada(produto)     |
| +saida(produto)       |
| +listar()             |
+-----------------+

---

## Diagrama de Uso (Use Case)

```text
        +----------------+
        |    Usuário     |
        +----------------+
               |
               | Login / Logout
               v
        +----------------+
        |    Dashboard   |
        +----------------+
        | Visualizar     |
        | produtos       |
        +----------------+
        | Gerenciar      |
        | estoque        |
        +----------------+
         /           \
        /             \
+----------------+  +----------------+
|  Produtos      |  |  Estoque       |
+----------------+  +----------------+
| Adicionar      |  | Entrada        |
| Atualizar      |  | Saída          |
| Remover        |  | Listar         |
+----------------+  +----------------+

## Diagrama de Fluxo de Dados (DFD) 

```text
Inicio
  |
  v
[Usuario abre o sistema]
  |
  v
[Login realizado?] --Não--> [Tela de Login]
  |
  Sim
  |
  v
[Dashboard Principal]
  |
[Usuario abre o sistema]
  |
  v
[Login realizado?] --Não--> [Tela de Login]
  |
  Sim
  |
  v
[Dashboard Principal]
  |
  +-------------------------------+
  |                               |
  v                               v
[Gerenciar Produtos]           [Gerenciar Estoque]
  |                               |
  v                               v
[CRUD de Produtos]              [Registrar Entrada/Saída]
  |                               |
  v                               v
[Atualizar Dashboard] <-----------+
  |
  v
[Fim]

---
Link do figma: https://www.figma.com/design/Pde9Vnt0nSuJST7JRtsYqY/Untitled?node-id=0-1&t=bDGjfGRCAq0acbke-1
