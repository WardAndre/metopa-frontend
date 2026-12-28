import { useEffect, useRef } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router'
import MainLayout from '../layouts/MainLayout'
import ManagementLayout from '../layouts/ManagementLayout'
import ReaderLayout from '../layouts/ReaderLayout'
import LoginPage from '../../features/auth/pages/LoginPage'
import RegistrationPage from '../../features/auth/pages/RegistrationPage'
import RequireAuthentication from './RequireAuthentication'
import RequireRole from './RequireRole'

type PageHeadingProps = {
  title: string
}

function PageHeading({ title }: PageHeadingProps) {
  useEffect(() => {
    document.title = title === 'Metopa' ? title : `${title} | Metopa`
  }, [title])

  return <h1>{title}</h1>
}

type PlaceholderPageProps = {
  title: string
  description: string
}

function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <>
      <PageHeading title={title} />
      <p>{description}</p>
    </>
  )
}

function HomePage() {
  return (
    <>
      <PageHeading title="Metopa" />
      <p>Plataforma de publicação e leitura de narrativas visuais.</p>
    </>
  )
}

function NotFoundPage() {
  return (
    <>
      <PageHeading title="Página não encontrada" />
      <p>A página solicitada não existe ou não está disponível.</p>
      <Link to="/">Voltar ao início</Link>
    </>
  )
}

export default function AppRouter() {
  const { pathname } = useLocation()
  const previousPathname = useRef(pathname)

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      previousPathname.current = pathname

      document.getElementById('main-content')?.focus()
    }
  }, [pathname])

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />

        <Route
          path="works/:workId"
          element={
            <PlaceholderPage
              title="Detalhes da obra"
              description="Os detalhes da obra serão disponibilizados em uma etapa posterior."
            />
          }
        />

        <Route path="login" element={<LoginPage />} />

        <Route path="register" element={<RegistrationPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route element={<ReaderLayout />}>
        <Route
          path="works/:workId/read/:installmentId"
          element={
            <PlaceholderPage
              title="Leitor"
              description="A experiência de leitura será disponibilizada em uma etapa posterior."
            />
          }
        />
      </Route>

      <Route element={<RequireAuthentication />}>
        <Route element={<MainLayout />}>
          <Route
            path="library"
            element={
              <PlaceholderPage
                title="Minha biblioteca"
                description="A biblioteca pessoal será disponibilizada em uma etapa posterior."
              />
            }
          />
        </Route>

        <Route element={<ReaderLayout />}>
          <Route
            path="studio/works/:workId/installments/:installmentId/preview"
            element={
              <PlaceholderPage
                title="Pré-visualização"
                description="A pré-visualização de conteúdo será disponibilizada em uma etapa posterior."
              />
            }
          />
        </Route>

        <Route element={<ManagementLayout section="studio" />}>
          <Route
            path="studio"
            element={
              <PlaceholderPage
                title="Creator Studio"
                description="O gerenciamento de obras será disponibilizado em uma etapa posterior."
              />
            }
          />

          <Route
            path="studio/works/new"
            element={
              <PlaceholderPage
                title="Criar obra"
                description="A criação de obras será disponibilizada em uma etapa posterior."
              />
            }
          />

          <Route
            path="studio/works/:workId"
            element={
              <PlaceholderPage
                title="Gerenciar obra"
                description="O gerenciamento da obra será disponibilizado em uma etapa posterior."
              />
            }
          />

          <Route
            path="studio/works/:workId/edit"
            element={
              <PlaceholderPage
                title="Editar obra"
                description="A edição de obras será disponibilizada em uma etapa posterior."
              />
            }
          />

          <Route
            path="studio/works/:workId/installments/:installmentId"
            element={
              <PlaceholderPage
                title="Editar publicação"
                description="A edição de publicações será disponibilizada em uma etapa posterior."
              />
            }
          />
        </Route>

        <Route element={<RequireRole role="ADMIN" />}>
          <Route element={<ManagementLayout section="moderation" />}>
            <Route
              path="admin/moderation"
              element={
                <PlaceholderPage
                  title="Moderação"
                  description="A moderação administrativa será disponibilizada em uma etapa posterior."
                />
              }
            />
          </Route>
        </Route>
      </Route>
    </Routes>
  )
}
