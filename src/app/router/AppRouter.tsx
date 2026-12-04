import { Route, Routes } from 'react-router'
import MainLayout from '../layouts/MainLayout'
import ManagementLayout from '../layouts/ManagementLayout'
import ReaderLayout from '../layouts/ReaderLayout'

function HomePage() {
  return (
    <>
      <h1>Metopa</h1>
      <p>Plataforma de publicação e leitura de narrativas visuais.</p>
    </>
  )
}

function ReaderPage() {
  return (
    <>
      <h1>Leitor</h1>
      <p>A experiência de leitura será disponibilizada em uma etapa posterior.</p>
    </>
  )
}

function StudioPage() {
  return (
    <>
      <h1>Creator Studio</h1>
      <p>O gerenciamento de obras será disponibilizado em uma etapa posterior.</p>
    </>
  )
}

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
      </Route>

      <Route element={<ReaderLayout />}>
        <Route path="works/:workId/read/:installmentId" element={<ReaderPage />} />
      </Route>

      <Route element={<ManagementLayout />}>
        <Route path="studio" element={<StudioPage />} />
      </Route>
    </Routes>
  )
}
