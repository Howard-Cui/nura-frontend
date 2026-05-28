# Nura Space Web

Frontend for the Nura Space weather challenge. The app lets a user sign up or
log in, choose an Australian target city, fetch the current weather, and receive
live weather updates over WebSocket.

## Tech stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- next-intl
- Zustand
- shadcn-style local UI components

## Setup

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_SOCKET_URL=ws://localhost:8080/api/socket
```

Adjust the values to match the backend service URL and WebSocket endpoint.

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Available scripts

```bash
npm run dev            # Start local Next.js development server
npm run build          # Build production bundle
npm run start          # Start production server after build
npm run lint           # Run ESLint
npm run type-check     # Run TypeScript type checking
npm run format         # Format project with Prettier
npm run format:check   # Check formatting
npm run fix-code       # Run ESLint fix and Prettier write
```

## Folder structure

```text
app/
  [locale]/
    auth/page.tsx       Auth page
    layout.tsx          Locale layout, providers, auth guard, socket provider
    page.tsx            Main weather page
  globals.css           Global styles

components/
  auth/                 Login/signup form and route guard
  providers/            Client providers such as WebSocket connection handling
  shadcn/               Local reusable UI primitives
  city-select.tsx       Australian city selector
  weather-card.tsx      Weather display card

hooks/
  useHandleError.ts     Shared UI/API error handling

models/
  auth.ts               Auth request/response types
  socket.ts             WebSocket event and message types
  user.ts               User type
  weather.ts            Weather response type

services/
  auth.ts               Sign up and login API calls
  base.ts               Fetch headers, token refresh, response handling
  socket.ts             WebSocket handshake construction
  user.ts               Current user and target city API calls
  weather.ts            Weather API call

state/
  useUserState.ts       Persisted Zustand user session state
  useWeatherState.ts    Zustand weather state

utils/
  australian-cities.ts  City list used by the selector
  i18n/                 next-intl routing and message setup
  shadcn.ts             UI class name helper

proxy.ts                next-intl middleware
env.d.ts                Public environment variable typings
```

## Authentication flow

The app stores tokens returned from the backend in `localStorage`:

- `accessToken`
- `refreshToken`

Authenticated requests send:

```http
Authorization: Bearer <accessToken>
```

If an authenticated request returns `401`, `services/base.ts` attempts to
refresh the access token through:

```http
POST /users/me/refresh-token
```

with this JSON body:

```json
{
  "refreshToken": "<refreshToken>"
}
```

## API messages

### Sign up

```http
POST /users/sign-up
Content-Type: application/json
```

```json
{
  "username": "demo",
  "password": "password"
}
```

Expected response:

```ts
{
  accessToken: string
  refreshToken: string
  user: {
    id: string
    username: string
    createdAt: string
    targetCity?: string
  }
}
```

### Log in

```http
POST /users/login
Content-Type: application/json
```

```json
{
  "username": "demo",
  "password": "password"
}
```

Expected response shape is the same as sign up.

### Get current user

```http
GET /users/me
Authorization: Bearer <accessToken>
```

Expected response:

```ts
{
  id: string
  username: string
  createdAt: string
  targetCity?: string
}
```

### Update target city

This is the push message used by the UI when the selected city changes.

```http
PATCH /users/me/target-city
Authorization: Bearer <accessToken>
Content-Type: application/json
```

```json
{
  "targetCity": "Melbourne"
}
```

Expected response:

```ts
{
  id: string
  username: string
  createdAt: string
  targetCity?: string
}
```

### Get weather

```http
GET /weather?city=Melbourne
Authorization: Bearer <accessToken>
```

Expected response:

```ts
{
  time: string
  temperature: number
  apparentTemperature: number
  condition: WeatherCodeKey
  windSpeed: number
  precipitation: number
  isDay: boolean
}
```

## WebSocket contract

The socket connection is created in `services/socket.ts`.

Connection URL:

```text
NEXT_PUBLIC_SOCKET_URL?token=<url-encoded-access-token>
```

Example:

```text
ws://localhost:3001/ws?token=eyJ...
```

### Handshake message

After connecting, the backend should send:

```json
{
  "event": "connected",
  "connectionId": "connection-id"
}
```

The frontend waits for this message before treating the socket as ready.

### Heartbeat message

The frontend sends a heartbeat every 4 minutes while the socket is open:

```json
{
  "event": "heartbeat"
}
```

### Weather update message

When live weather changes, the backend should push:

```json
{
  "event": "weatherUpdate",
  "data": {
    "time": "2026-05-28T10:00:00.000Z",
    "temperature": 18.5,
    "apparentTemperature": 17.9,
    "condition": "partlyCloudy",
    "windSpeed": 12,
    "precipitation": 0,
    "isDay": true
  }
}
```

The frontend receives this message in `components/providers/socket-provider.tsx`
and writes `data` into `useWeatherState`, which updates the weather card.

### Push message

Internal users can create a push message from the backend. Matching connected
users receive:

```json
{
  "event": "pushMessage",
  "data": {
    "city": "Melbourne",
    "message": "Heavy rain is expected this afternoon."
  }
}
```

The frontend receives this message in `components/providers/socket-provider.tsx`
and displays it as a toast popup.

### Reconnect behavior

If the socket closes unexpectedly, the frontend reconnects with exponential
backoff:

- starts at 1 second
- doubles after each failed attempt
- caps at 30 seconds

Normal close code `1000` is treated as intentional and does not trigger
reconnect.

## Notes for review

- Routes are localized with `next-intl`; the default locale is handled by
  `proxy.ts` and `utils/i18n`.
- User state is persisted with Zustand under the `user` storage key.
- Weather state is kept in memory only.
- The project expects a compatible backend to provide the REST and WebSocket
  contracts described above.
