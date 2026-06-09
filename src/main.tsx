import './index.css'
import { ViteReactSSG } from 'vite-react-ssg'
import { routes } from './routes'

// ViteReactSSG pre-renders each route in `routes` to static HTML at build time
// and hydrates it on the client. This is what makes the marketing copy visible
// to search-engine crawlers in the initial HTML response.
export const createRoot = ViteReactSSG({ routes })
