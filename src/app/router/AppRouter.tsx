import { Route, Routes } from 'react-router'

function HomePage() {
  return (
    <main>
      <h1>Metopa</h1>
      <p>Plataforma de publicação e leitura de narrativas visuais.</p>
    </main>
  )
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  )
}
