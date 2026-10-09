import { useNavigate } from 'react-router-dom'

function DetalhesPage() {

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
            Mais detalhes sobre mim
          </h2>

          <p className="mt-3 leading-7 text-slate-600">
            Sou estudante de Desenvolvimento de Software e tenho interesse em
            desenvolvimento Web, design de interfaces em CSS, gaming e anime.
            Gosto de aprender novas tecnologias, criar projetos funcionais e
            explorar ideias que combinem criatividade, usabilidade e um bom
            visual.
          </p>

        </div>

        

        <button
          onClick={() => navigate(-2)}
          className="mt-8 rounded-lg bg-slate-700 px-5 py-3 font-semibold text-white hover:bg-slate-800"
        >
          ← Voltar ao início
        </button>

      </div>

    </main>
  )
}

export default DetalhesPage