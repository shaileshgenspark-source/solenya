# AGENTS.md

Guides agentic coding assistants working in the Solenya codebase.

## Commands

- `npm run dev` - Start Next.js development server (localhost:3000)
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint (eslint-config-next)

**Note:** No testing framework configured. Before adding tests, consult with the team.

## Tech Stack

- Next.js 15 (App Router), TypeScript (strict mode)
- CSS Variables + Tailwind (inline styles for dynamic values)
- React hooks, Capacitor (Android), Framer Motion (available)
- Utilities: date-fns, lucide-react

## Code Style

### Structure

```
src/
├── app/           # Next.js App Router pages
├── components/    # UI components (base in ui/)
├── data/          # Mock data
├── types/         # TypeScript definitions
├── lib/           # Utilities
├── services/      # API layers
├── styles/        # globals.css
```

### Conventions

- Client components: `'use client';` at top
- PascalCase components, camelCase functions/variables
- Export as `export default function ComponentName()`
- Interfaces above components: `interface PropsName { }`

### TypeScript

- Define types in `src/types/` following DPDP Act domain models
- Type unions use SCREAMING_SNAKE_CASE: `type ConsentStatus = 'GRANTED' | 'REVOKED'`
- Prefer interfaces for object shapes
- Type all component props

### Imports

```typescript
// External
import Link from 'next/link';
import { useState, useEffect } from 'react';

// Internal with @/ alias
import { mockConsents } from '@/data/mockConsents';
import { Consent } from '@/types/consent';
```

### Styling

- Use CSS variables from `globals.css`: `var(--bg-primary)`, `var(--strava-orange)`
- Tailwind for layout: `className="flex items-center gap-4"`
- Inline styles for dynamic values and CSS variables

```typescript
<div className="card" style={{
  padding: 'var(--space-4)',
  background: 'var(--bg-card)',
}}>
```

### Hooks

- `useState` for local state, `useEffect` for side effects
- `useRef` for DOM references
- Cleanup observers/timers in useEffect return

```typescript
useEffect(() => {
  const observer = new IntersectionObserver(...);
  if (ref.current) observer.observe(ref.current);
  return () => observer.disconnect();
}, []);
```

### Naming

- Components: PascalCase (`StatCard.tsx`)
- Functions/Variables: camelCase (`getMockConsentSummary`)
- Types: PascalCase (`interface Consent`)
- Type Unions: SCREAMING_SNAKE_CASE (`type Status = 'GRANTED' | 'REVOKED'`)
- Constants: UPPER_SNAKE_CASE (`const MAX_RETRIES = 3`)

### Error Handling

- TypeScript for compile-time checking
- try/catch for async operations
- User-friendly messages, not technical errors

### Page Pattern

```typescript
'use client';
import { useState, useEffect } from 'react';

export default function PageName() {
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => { setIsLoaded(true); }, []);
  return <div>{/* content */}</div>;
}
```

### Animations

```typescript
style={{
  opacity: isLoaded ? 1 : 0,
  transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
  transition: 'all 0.6s var(--ease-spring)'
}}
```

### Types & Data

- Types in `src/types/` (consent.ts, user.ts, grievance.ts, dataRequest.ts, nominee.ts)
- Export all from `src/types/index.ts`
- Mock data in `src/data/` following `mockConsents.ts` pattern

### Mobile

- Design mobile-first (Capacitor app)
- Touch-friendly (swipe, tap)
- Test on small screens

## Before Committing

Run `npm run lint` and fix issues. Ensure TypeScript compiles, test in dev mode, verify mobile responsiveness.
