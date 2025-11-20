# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/edb24340-f401-4a16-8f92-032fd7287508

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/edb24340-f401-4a16-8f92-032fd7287508) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

## Running frontend + backend together

The repository contains a FastAPI backend in `bee-assistant-api/` and the React/Vite frontend at the root. To boot both stacks simultaneously:

1. **Install backend deps** \
   ```sh
   cd bee-assistant
   python -m venv .venv
   .\.venv\Scripts\activate   # or source .venv/bin/activate on macOS/Linux
   pip install -r bee-assistant-api/requirements.txt
   ```
2. **Install frontend deps** \
   ```sh
   npm install
   ```
3. **Provide environment variables** \
   Create `.env` (backend) and `.env.local` (frontend) as needed. O frontend conversa com o FastAPI usando `VITE_API_URL` (padrão `http://localhost:8000`). O backend sempre usa o SQLite local em `bee-assistant-api/../bee_assistant.db`, então não é necessário (nem suportado) definir `DATABASE_URL`. Ajuste apenas os valores de autenticação descritos em `bee-assistant-api/app/core/config.py`, como `JWT_SECRET_KEY`. Para liberar o frontend em outras portas/origens, defina `FRONTEND_ORIGINS` (lista separada por vírgula, ex.: `http://localhost:8080,http://localhost:4173`); o padrão já inclui `http://localhost:8080`.
4. **Run both servers** (from an activated virtualenv):
   ```sh
   npm run dev:full
   ```
   This command launches:
   - FastAPI with `uvicorn` on `http://localhost:8000`
   - Vite on `http://localhost:8080`

You can still run them individually with `npm run dev:backend` and `npm run dev:frontend`. Stop the combined process with `Ctrl+C`, which terminates both child processes.

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS


