# Todo React Avançado

Um aplicativo de lista de tarefas (To-Do List) desenvolvido com React, utilizando conceitos avançados como Context API, Custom Hooks, Memoization e Hooks padrão do React.

## Tecnologias Utilizadas

- **React.js** (com Vite)
- **Tailwind CSS** (para estilização rápida e responsiva - Mobile First)
- **Context API** (para gerenciamento de estado global)
- **Hooks padrão**: `useState`, `useEffect`, `useCallback`, `useMemo`, `useContext`
- **Custom Hooks**: `useLocalStorage` (para persistência de dados no navegador)
- **Memoization**: `React.memo` (para otimização de renderização de componentes)

## Estrutura de Pastas e Componentes

- `src/context/TodoContext.jsx`: Contexto global da aplicação.
- `src/hooks/useLocalStorage.js`: Hook customizado para gerenciar leitura e escrita no LocalStorage do navegador.
- `src/components/TodoForm.jsx`: Formulário para adicionar novas tarefas.
- `src/components/TodoFilters.jsx`: Filtros de tarefas (Todas, Pendentes, Concluídas).
- `src/components/TodoList.jsx`: Lista contendo as tarefas (renderiza `TodoItem`).
- `src/components/TodoItem.jsx`: Componente individual da tarefa (com checkbox e botão de remover).

## Instruções para Rodar o Projeto Localmente

1. Certifique-se de ter o [Node.js](https://nodejs.org/) instalado.
2. Clone o repositório em sua máquina:
   ```bash
   git clone https://github.com/SEU_USUARIO/todo-react-avancado.git
   ```
3. Acesse a pasta do projeto:
   ```bash
   cd todo-react-avancado
   ```
4. Instale as dependências:
   ```bash
   npm install
   ```
5. Execute o projeto em modo de desenvolvimento:
   ```bash
   npm run dev
   ```
6. Abra o navegador no endereço indicado (geralmente `http://localhost:5173`).

## Dicas de Avaliação (Performance)

- O projeto utiliza `React.memo` em componentes como `TodoForm`, `TodoItem` e `TodoFilters` para evitar renderizações desnecessárias.
- O arquivo `TodoContext.jsx` possui `console.log("Filtering todos...")` atrelado ao `useMemo` para mostrar quando o cálculo de filtragem de fato ocorre.
- O componente `TodoItem.jsx` possui um `console.log` para que seja possível inspecionar no Console (do Developer Tools) e verificar que apenas o item alterado ou novo é renderizado, enquanto os demais não sofrem re-renderização desnecessária, validando o ganho de performance.
