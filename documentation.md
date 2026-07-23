# AI Assistant — Project Documentation

A client-side-only chat application built with React 19 and Vite. There is **no backend included in this repository** — authentication and chat history are stored entirely in the browser (`localStorage`/`sessionStorage`), and sending a chat message calls out to an external REST endpoint that must be run separately.

## 1. Tech Stack

- **React 19** (function components + hooks, no class components)
- **Vite** (dev server + build tool)
- **react-router-dom v7** (client-side routing)
- **react-icons** (icon set, `react-icons/fa`)
- **react-markdown** + **remark-gfm** + **remark-math** + **rehype-katex** + **katex** (renders assistant replies as Markdown, including tables and math)
- No TypeScript, no CSS framework (plain global CSS files per feature area), no state-management library (Redux/Zustand) — all state is React Context + `useState`.

## 2. Getting Started

```bash
npm install
npm run dev       # start the Vite dev server
npm run build     # production build
npm run lint      # eslint
npm run preview   # preview a production build
```

**Environment variables** (`.env.example`): `VITE_GEMINI_API_KEY` and `VITE_GEMINI_MODEL` are present but **currently unused/dead code** — `src/utils/constants.js` has them fully commented out, and nothing in the app calls the Gemini API. They do not need to be set for the app to run.

**Chat backend dependency**: the only real network call the app makes is in `src/api/chatApi.js`, which does `POST http://localhost:5165/api/chat` with `{ message }` and expects `{ response }` back. This backend is **not included in this repository** — without it running, every chat send will hit the catch block and display "Something went wrong. Please try again." as the assistant's reply. The UI, chat history, auth, and all other features work fully without it.

## 3. Folder / File Structure

| Path | Purpose |
|---|---|
| `src/main.jsx` | App entry point, mounts `<App />` |
| `src/App.jsx` | Wraps the app in `ThemeProvider` → `AuthProvider` → `AppRoutes` |
| `src/routes/` | `AppRoutes.jsx` (route table), `ProtectedRoute.jsx` (auth gate) |
| `src/pages/` | `Login.jsx`, `Signup.jsx`, `Home.jsx` (chat page), `NotFound.jsx` |
| `src/Layouts/MainLayout.jsx` | Post-login shell: `Navbar` + collapsible `Sidebar` + main content area |
| `src/components/Navbar/` | `Navbar.jsx` (top bar, sidebar-collapse toggle), `UserProfile.jsx` (avatar + logout dropdown) |
| `src/components/Sidebar/` | `Sidebar.jsx` (search + New Chat + Recents), `ChatHistory.jsx`, `HistoryItem.jsx`, `NewChatButton.jsx` |
| `src/components/chat/` | `ChatContainer.jsx` (header + empty-state/message-list switch), `EmptyState.jsx` (centered hero + suggestion chips), `MessageList.jsx`, `ChatMessage.jsx` (markdown rendering), `ChatInput.jsx` (text input, mic, send), `CopyButton.jsx`, `MessageTime.jsx`, `TypingIndicator.jsx` |
| `src/components/Speech/SpeechButton.jsx` | Per-message "read aloud" button (text-to-speech) |
| `src/components/common/` | `ThemeToggle.jsx` (in use); `Button.jsx`, `Loader.jsx`, `Modal.jsx` are empty, unused stub files |
| `src/context/` | `AuthContext.jsx`, `ChatContext.jsx`, `ThemeContext.jsx` — the three app-wide React Contexts |
| `src/hooks/` | `useLocalStorage.js` (generic persisted-state hook), `useSpeechRecognition.js` (STT), `useSpeechSynthesis.js` (TTS), `useAutoScroll.js` |
| `src/services/AuthService.js` | All auth logic + `localStorage`/`sessionStorage` reads/writes |
| `src/api/chatApi.js` | The one real network call (`sendMessage`) |
| `src/styles/` | Plain global CSS, one file per feature area, imported directly by the component that needs it |
| `src/utils/` | `formatTime.js` (timestamp formatting), `constants.js` (dead Gemini constants, unused) |

## 4. Routing Map

Defined in `src/routes/AppRoutes.jsx`:

| Path | Element | Access |
|---|---|---|
| `/login` | `Login` | Public |
| `/signup` | `Signup` | Public |
| `/` | `Home` (chat page) | Protected — wrapped in `ProtectedRoute`, redirects to `/login` if not authenticated |
| `*` | `NotFound` | Public |

`ProtectedRoute.jsx` reads `isAuthenticated` from `AuthContext` and renders `<Navigate to="/login" replace />` when false.

## 5. Auth Flow

Everything lives in `src/services/AuthService.js`, wrapped by `src/context/AuthContext.jsx` (`useAuth()` hook exposing `user`, `login`, `signup`, `logout`, `isAuthenticated`).

- **Demo user**: a hardcoded `{ username: "admin", password: "password123", name: "Admin" }`, checked in plaintext (no hashing — this is a local demo, not production-grade auth).
- **Sign up** (`AuthService.signup`): creates a new local account. Usernames are checked case-insensitively against both the demo user and all previously signed-up users; duplicates (including "Admin" vs "admin") are rejected. New accounts are appended to a JSON array in `localStorage["ai-assistant-users"]` and the user is immediately logged in.
- **Log in** (`AuthService.login`): looks up the username (case-insensitive) against the demo user first, then the stored-users array; password comparison is exact (`===`). On success, writes `{username, name}` to `localStorage["ai-assistant-user"]` if "Remember Me" was checked, otherwise to `sessionStorage["ai-assistant-user"]`.
- **Log out** (`AuthService.logout`): clears the session key from both storages.
- **Session rehydration**: `AuthContext` initializes its `user` state via a lazy `useState(() => AuthService.getCurrentUser())` (not an effect) so a page refresh doesn't briefly appear logged-out before `ProtectedRoute` evaluates.

`localStorage` keys used: `ai-assistant-user` (current session), `ai-assistant-users` (signed-up accounts).

## 6. Chat Flow

`src/context/ChatContext.jsx` manages **multiple conversations**, persisted via the generic `src/hooks/useLocalStorage.js` hook under the key `ai-assistant-chats`. Shape:

```json
{
  "conversations": [
    {
      "id": "conv_<timestamp>_<random>",
      "title": "New Chat",
      "messages": [
        { "id": 1, "role": "assistant", "text": "Hello! How can I help you today?", "timestamp": "..." }
      ],
      "createdAt": "...",
      "updatedAt": "..."
    }
  ],
  "activeConversationId": "conv_..."
}
```

Every new conversation is seeded with one hardcoded assistant greeting. `useChat()` exposes the active conversation's `messages`, plus `addMessage`, `loading`/`setLoading`, `conversations`, `activeConversationId`, `startNewChat`, `switchConversation`, `deleteConversation`.

**Empty vs. active UI**: `ChatContainer.jsx` checks whether the active conversation has any `role: "user"` message yet. If not, it renders `EmptyState.jsx` — a centered heading, the message input, and clickable suggestion chips that prefill the input. Once the first message is sent, it switches to `MessageList.jsx` (scrolling history) with the input pinned at the bottom.

**Sending a message** (`ChatInput.jsx`): builds a `{id, role:"user", text, timestamp}` object, calls `addMessage`, then calls `sendMessage(text)` from `src/api/chatApi.js` (see §2 for the backend dependency). On success, the reply is added as an assistant message; on failure, a fallback "Something went wrong. Please try again." message is added instead. Pressing **Enter** in the input sends the message, same as clicking the send button; both are guarded against double-submit while a send is already `loading`.

**Sidebar**: `Sidebar.jsx` renders a search box (filters the visible `Recents` list by conversation title, presentation-only — it doesn't affect which conversation is actually active), a "New Chat" row, and `ChatHistory.jsx` (sorted by `updatedAt` descending, each `HistoryItem` deletable). The sidebar can be collapsed/expanded via a toggle button in the `Navbar` (state lives in `MainLayout.jsx`, passed down as props — no dedicated context needed since both `Navbar` and `Sidebar` are direct children of `MainLayout`).

## 7. Speech Features

- **Speech-to-text**: `src/hooks/useSpeechRecognition.js` wraps the native `window.SpeechRecognition`/`window.webkitSpeechRecognition` API. The mic button in `ChatInput.jsx` toggles listening; interim results are streamed directly into the input via a callback (not polled state). Disabled with an explanatory tooltip in browsers without support (e.g. Firefox by default).
- **Text-to-speech**: `src/hooks/useSpeechSynthesis.js` wraps `window.speechSynthesis`/`SpeechSynthesisUtterance`. `src/components/Speech/SpeechButton.jsx` renders a speaker/stop icon on each assistant message; starting a new utterance cancels any other one currently playing, so only one message speaks at a time app-wide.

Both rely on browser support — Chrome has the most complete implementation of both APIs.

## 8. Theming

`src/styles/theme.css` defines CSS custom properties (`--bg`, `--surface`, `--header-bg`, `--text`, `--text-secondary`, `--border`, `--accent`, `--accent-text`, `--user-bubble-bg`, `--user-bubble-text`, `--code-bg`, `--code-text`, `--input-bg`, `--danger`) under `:root[data-theme="light"]` and `:root[data-theme="dark"]`. `src/context/ThemeContext.jsx` toggles `document.documentElement.dataset.theme` and persists the choice to `localStorage["theme"]` (falling back to the OS `prefers-color-scheme` on first visit). `ThemeToggle.jsx` (in the chat header) is the only UI control for it.

**Exception**: `Login.jsx` and `Signup.jsx` intentionally use a **fixed dark glassmorphism design** (hardcoded colors in `src/styles/login.css`, not theme variables) and do not change with the light/dark toggle — this was a deliberate design choice to match a specific reference visual, independent of the rest of the app's theming system.

## 9. Provider / Component Tree

```
App
 └─ ThemeProvider
     └─ AuthProvider
         └─ AppRoutes
             ├─ Login            (public, /login)
             ├─ Signup           (public, /signup)
             ├─ ProtectedRoute
             │   └─ Home         (/, requires auth)
             │       └─ ChatProvider
             │           └─ MainLayout
             │               ├─ Navbar (sidebar toggle, UserProfile avatar/logout)
             │               ├─ Sidebar (search, New Chat, Recents/ChatHistory)
             │               └─ ChatContainer
             │                   ├─ EmptyState (no user messages yet)
             │                   │   └─ ChatInput
             │                   └─ MessageList + ChatInput (once a message exists)
             └─ NotFound         (*, catch-all)
```

## 10. Known Limitations

- **No real backend.** Auth and chat history are entirely client-side/localStorage; passwords are stored in plaintext. This is suitable for a demo/prototype only, not production.
- **Chat replies require a separate server** at `http://localhost:5165/api/chat` that isn't part of this repo.
- **`VITE_GEMINI_API_KEY`/`VITE_GEMINI_MODEL`** in `.env.example` are unused dead code.
- **`src/components/common/Button.jsx`, `Loader.jsx`, `Modal.jsx`** are empty, unreferenced stub files.
- **Sidebar search is presentation-only** — it filters what's visible in the Recents list but doesn't affect which conversation is currently active.
