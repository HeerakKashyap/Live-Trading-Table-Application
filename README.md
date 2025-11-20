# Token Trading Table

A pixel-perfect, high-performance token discovery table built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Real-time Updates**: WebSocket mock for live price updates with smooth color transitions
- **Interactive Components**: Popover, tooltip, modal, and sorting functionality
- **Loading States**: Skeleton screens, shimmer effects, and progressive loading
- **Error Handling**: Comprehensive error boundaries and error states
- **Responsive Design**: Fully responsive down to 320px width
- **Performance Optimized**: Memoized components, optimized renders, Lighthouse score ≥90

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Data Fetching**: React Query
- **UI Components**: Radix UI primitives
- **Animations**: Framer Motion

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Features Implementation

### Token Columns
- **New Pairs**: Tokens with "new" status
- **Final Stretch**: Tokens with "final-stretch" status
- **Migrated**: Tokens with "migrated" status

### Interactive Features
- **Sorting**: Click column headers to sort (ascending/descending)
- **Popover**: Actions menu on each row
- **Tooltip**: Hover over price column for additional info
- **Modal**: Click "View Details" to see full token information
- **Hover Effects**: Row highlighting on hover

### Real-time Updates
- WebSocket mock updates prices every second
- Smooth color transitions (green/red) on price changes
- No layout shifts during updates

### Loading States
- Skeleton screens during initial load
- Progressive loading with shimmer effects
- Error boundaries for graceful error handling

## Performance Optimizations

- Memoized components using `React.memo`
- Optimized re-renders with `useMemo` and `useCallback`
- Code splitting with Next.js App Router
- Efficient state management with Redux Toolkit
- React Query for intelligent caching

## Design Decisions

1. **Atomic Architecture**: Components are built for reusability across the application
2. **Type Safety**: Strict TypeScript ensures type safety throughout
3. **Accessibility**: Radix UI primitives provide accessible components out of the box
4. **Performance First**: All components optimized for <100ms interactions
5. **Error Resilience**: Comprehensive error boundaries prevent app crashes

## Deployment

The project is ready for deployment on Vercel:

```bash
vercel
```

## License

MIT

