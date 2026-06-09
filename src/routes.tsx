import type { RouteRecord } from 'vite-react-ssg'
import Home from './pages/Home'

// One route today (the marketing home page). Add more entries here and
// vite-react-ssg will statically render each to its own crawlable HTML file.
export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Home />,
    entry: 'src/pages/Home.tsx',
  },
]
