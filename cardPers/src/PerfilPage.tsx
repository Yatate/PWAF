import { useNavigate } from 'react-router-dom'

function PerfilPage() {

  const navigate = useNavigate()

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">

      <div className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-lg">

        <h1 className="text-3xl font-bold text-slate-800">
          Gonçalo Pereira
        </h1>

        <p className="mt-2 text-lg text-slate-500">
          Desenvolvimento de Software · 2.º ano
        </p>

        <div className="mt-8">

          <h2 className="text-xl font-bold text-slate-700">
            Sobre mim
          </h2>

          <p className="mt-3 leading-7 text-slate-600">
            Sou estudante de Desenvolvimento de Software e tenho
            interesse em desenvolvimento Web, CSS, Gaming e Anime.
          </p>

        </div>

        <div className="mt-8">

          <h2 className="text-xl font-bold text-slate-700">
            Interesses
          </h2>

          <div className="mt-4 flex gap-3">

            <span className="rounded-full bg-blue-100 px-4 py-2 text-blue-700">
              Web Dev
            </span>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-blue-700">
              CSS
            </span>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-blue-700">
              Jogos
            </span>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-blue-700">
              Anime
            </span>

          </div>

        </div>

        <button
          onClick={() => navigate('/')}
          className="mt-8 rounded-lg bg-slate-700 px-5 py-3 font-semibold text-white hover:bg-slate-800"
        >
          ← Voltar
        </button>

        <button
          onClick={() => navigate('/detalhes')}
          className="mt-8 rounded-lg bg-slate-700 px-5 py-3 ml-5 font-semibold text-white hover:bg-slate-800"
        >
          ← Ver mais detalhes
        </button>

      </div>

    </main>
  )
}

export default PerfilPage