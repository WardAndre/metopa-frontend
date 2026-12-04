import { Route, Routes } from 'react-router'
import MainLayout from '../layouts/MainLayout'

function HomePage() {
  return (
    <>
      <h1>Metopa</h1>
      <p>Plataforma de publicação e leitura de narrativas visuais.</p>
    </>
  )
}

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
      </Route>
    </Routes>
  )
}
