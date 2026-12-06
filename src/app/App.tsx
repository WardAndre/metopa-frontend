import { BrowserRouter } from 'react-router'
import ThemeProvider from './providers/ThemeProvider'
import AppRouter from './router/AppRouter'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </ThemeProvider>
  )
}
