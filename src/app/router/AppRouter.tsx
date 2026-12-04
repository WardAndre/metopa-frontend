import { Link, Route, Routes } from 'react-router'
import MainLayout from '../layouts/MainLayout'
import ManagementLayout from '../layouts/ManagementLayout'
import ReaderLayout from '../layouts/ReaderLayout'

type PlaceholderPageProps = {
  title: string
  description: string
}

function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <>
      <h1>{title}</h1>
      <p>{description}</p>
    </>
  )
}

function HomePage() {
  return (
    <>
      <h1>Metopa</h1>
      <p>Plataforma de publicação e leitura de narrativas visuais.</p>
    </>
  )
}

function NotFoundPage() {
  return (
    <>
      <h1>Página não encontrada</h1>
      <p>A página solicitada não existe ou não está disponível.</p>
      <Link to="/">Voltar ao início</Link>
    </>
  )
}

export default function AppRouter() {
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

        <Route
          path="login"
          element={
            <PlaceholderPage
              title="Entrar"
              description="A autenticação será disponibilizada em uma etapa posterior."
            />
          }
        />

        <Route
          path="register"
          element={
            <PlaceholderPage
              title="Cadastro"
              description="O cadastro de usuários será disponibilizado em uma etapa posterior."
            />
          }
        />

        <Route
          path="library"
          element={
            <PlaceholderPage
              title="Minha biblioteca"
              description="A biblioteca pessoal será disponibilizada em uma etapa posterior."
            />
          }
        />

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
    </Routes>
  )
}
