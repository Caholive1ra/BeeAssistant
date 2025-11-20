# Bee Assistant

> Plataforma de onboarding digital impulsionada por IA que conecta colaboradores a processos, documentos e metricas de forma segura.

## Sumario
- [Visao Geral](#visao-geral)
- [Principais recursos](#principais-recursos)
- [Arquitetura em alto nivel](#arquitetura-em-alto-nivel)
- [Stack principal](#stack-principal)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Pre-requisitos](#pre-requisitos)
- [Configuracao rapida](#configuracao-rapida)
- [Scripts npm uteis](#scripts-npm-uteis)
- [Endpoints principais da API](#endpoints-principais-da-api)
- [Variaveis de ambiente](#variaveis-de-ambiente)
- [Testes e qualidade](#testes-e-qualidade)
- [Boas praticas para contribuicao](#boas-praticas-para-contribuicao)
- [Suporte](#suporte)

## Visao Geral
Bee Assistant e um ecossistema completo para acelerar a experiencia de onboarding corporativo. O frontend (React + Vite) entrega um portal responsivo com chat alimentado por IBM watsonx Assistant + Discovery (RAG), gestao de documentos, analiticos e perfil de usuario. O backend (FastAPI + SQLite) concentra autenticacao JWT, persistencia de conversas e orquestra fluxos para integracoes com motores cognitivos.

## Principais recursos
- **Chat IA contextualizado**: interface em tempo real com historico, upload de anexos e mock de respostas pronta para integrar com watsonx/discovery.
- **Dashboard autenticado**: home autenticada com acoes rapidas, FAQ e atalhos para os principais fluxos do colaborador.
- **Gestao de documentos RAG**: upload, status de indexacao, busca e controles para reprocessamento da base de conhecimento.
- **Metricas operacionais**: KPIs de consumo, custo, consultas por categoria e distribuicao mensal usando Recharts.
- **Autenticacao e perfil**: registro/login com JWT, troca de email mediante confirmacao de senha e personalizacao de avatar.
- **Camada backend opinionada**: FastAPI modular com servicos, schemas e rotas para auth, usuarios e conversas.

## Arquitetura em alto nivel
```text
[React + Vite SPA] --REST/JSON--> [FastAPI (Auth + Conversas + Usuarios)]
                                           |
                                           +-- SQLAlchemy ORM --> SQLite (bee_assistant.db)
                                           |
                                           +-- Integracoes planejadas -> IBM watsonx Assistant + Discovery (RAG)
```

## Stack principal
| Camada          | Tecnologias                                                                 |
|-----------------|-----------------------------------------------------------------------------|
| Frontend        | React 18, Vite, TypeScript, shadcn-ui, Tailwind CSS, React Router, React Query |
| Observabilidade | Recharts, Sonner Toaster, Lucide Icons                                       |
| Backend         | FastAPI, Uvicorn, SQLAlchemy 2, Pydantic v2, JWT (PyJWT), bcrypt             |
| Dados           | SQLite local (bee-assistant-api/bee_assistant.db)                           |

## Estrutura de pastas
```text
project-root/
|-- public/                     # Assets estaticos
|-- src/
|   |-- components/             # Layout, autenticacao, UI shadcn
|   |-- pages/                  # Index, Home, Chatbot, Dashboard, Metrics, Documents, Profile
|   |-- context/AuthContext.tsx # Cliente de autenticacao JWT
|   `-- lib, hooks, tests       # Utilitarios e cobertura
|-- bee-assistant-api/
|   |-- app/
|   |   |-- api/                # Rotas FastAPI (auth, conversations, users)
|   |   |-- core/               # Config, security e excecoes
|   |   |-- db/                 # Models SQLAlchemy e conexao
|   |   `-- services/           # Dominios de usuarios e conversas
|   `-- main.py                 # Instancia FastAPI + CORS
|-- package.json                # Scripts frontend/full stack
`-- requirements*.txt           # Dependencias Python
```

## Pre-requisitos
- Node.js >= 18 (recomendado 20 LTS) + npm
- Python >= 3.11 com `venv`
- Git

## Configuracao rapida
1. **Clonar o repositorio**
   ```sh
   git clone <URL>
   cd bee-assistant
   ```
2. **Backend FastAPI**
   ```sh
   python -m venv .venv
   .\.venv\Scripts\activate    # macOS/Linux: source .venv/bin/activate
   pip install -r bee-assistant-api/requirements.txt
   ```
3. **Frontend / monorepo**
   ```sh
   npm install
   ```
4. **Variaveis de ambiente**
   - Backend: criar `bee-assistant-api/.env` (veja [Variaveis de ambiente](#variaveis-de-ambiente)).
   - Frontend: criar `.env.local` ou usar `.env` existente.
5. **Executar**
   ```sh
   # API isolada
   npm run dev:backend

   # Frontend isolado
   npm run dev:frontend

   # Full stack (FastAPI + Vite) com logs multiplexados
   npm run dev:full
   ```
   Servicos padrao: `http://localhost:8000` (API) e `http://localhost:8080` (SPA).

6. **Build de producao**
   ```sh
   npm run build
   # backend: usar uvicorn/gunicorn apontando para bee-assistant-api/main.py
   ```

## Scripts npm uteis
| Script                | Descricao                                                      |
|-----------------------|----------------------------------------------------------------|
| `npm run dev`         | Alias para `vite` (frontend apenas)                            |
| `npm run dev:backend` | Uvicorn com recarregamento apontando para o backend            |
| `npm run dev:frontend`| Vite em modo desenvolvimento                                   |
| `npm run dev:full`    | Executa backend + frontend via `concurrently`                  |
| `npm run build`       | Build de producao do frontend                                  |
| `npm run preview`     | Servidor estatico local para validar o build                   |
| `npm run lint`        | ESLint (TypeScript + React Hooks)                              |
| `npm run test`        | Vitest + Testing Library                                       |

## Endpoints principais da API
| Metodo & rota                        | Funcao                                                 |
|-------------------------------------|--------------------------------------------------------|
| `POST /auth/register`               | Cria usuario com email e senha (hash bcrypt)           |
| `POST /auth/login`                  | Retorna JWT (`access_token`)                           |
| `GET /auth/me`                      | Dados do usuario autenticado                           |
| `POST /conversations/`              | Abre nova conversa vinculada ao usuario                |
| `POST /conversations/{id}/messages` | Adiciona mensagem e atualiza `updated_at`              |
| `GET /conversations/user`           | Lista conversas ordenadas por atualizacao              |
| `GET /conversations/{id}`           | Retorna conversa + mensagens                           |
| `PATCH /users/me/email`             | Atualiza email mediante confirmacao de senha atual     |

Endpoints (exceto register/login) exigem header `Authorization: Bearer <token>`.

## Variaveis de ambiente
### Backend (`bee-assistant-api/.env`)
| Variavel               | Default                     | Descricao                                               |
|------------------------|-----------------------------|---------------------------------------------------------|
| `JWT_SECRET_KEY`       | `change-this-in-prod`       | Segredo usado para assinar tokens                       |
| `JWT_ALGORITHM`        | `HS256`                     | Algoritmo JWT                                           |
| `JWT_EXPIRES_IN_MINUTES` | `60`                      | Expiracao do token                                      |
| `FRONTEND_ORIGINS`     | `http://localhost:8080`     | Lista separada por virgula com origens liberadas no CORS|

O backend usa sempre SQLite local (`bee_assistant.db`). Para trocar de banco ajuste `DATABASE_URL` em `app/db/database.py`.

### Frontend (`.env.local` ou `.env`)
| Variavel                         | Default                 | Descricao                                     |
|---------------------------------|-------------------------|-----------------------------------------------|
| `VITE_API_URL`                  | `http://localhost:8000` | URL base das rotas FastAPI                    |
| `VITE_SUPABASE_URL`             | opcional                | Reserva para futuras integracoes              |
| `VITE_SUPABASE_PROJECT_ID`      | opcional                |                                               |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | opcional                |                                               |

## Testes e qualidade
- `npm run test`: executa Vitest + Testing Library (jsdom).
- `npm run lint`: garante padrao ESLint (TypeScript + React).
- Backend: recomenda-se adicionar pytest/HTTPX para cobrir os servicos antes de ir a producao.

## Boas praticas para contribuicao
- Manter componentes acessiveis (atalhos, aria-labels, contraste).
- Reaproveitar utilitarios existentes (`cn`, temas tailwind, componentes shadcn).
- Ajustes visuais devem respeitar a identidade Bee Assistant (cores roxo/amarelo, tom profissional).
- Mudancas em schema SQLite exigem atualizacao manual ou migracao via Alembic (roadmap).
- Inclua capturas ou notas de testes manuais relevantes ao abrir PR.

## Suporte
Este repositorio representa o portal e a API do Bee Assistant. Para duvidas ou solicitacoes abra uma issue interna ou contate o time do produto. Integracoes proprietarias (IBM watsonx Assistant, Discovery, Teams, Slack) sao disponibilizadas sob demanda.
