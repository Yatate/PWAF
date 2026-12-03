import { useNavigate } from 'react-router-dom';     
import { useState } from 'react';



function ContadorPage() {

    const navigate = useNavigate();
    
    const [contador, setContador] = useState(0)

    function contar() {

        setContador(contador + 1)
        console.log('Contador = ', contador)
    }

    function descontar() {

        setContador(contador - 1)
        console.log('Contador =', contador)

        if (contador == 0) {
           setContador(contador + 0)
        }
    }


  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">

      <div className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-lg">

        <h1 className="text-2xl flex flex-wrap justify-center font-bold text-slate-800">
          Contador com useState
        </h1>

          <p className='mt-6 text-6xl flex flex-wrap justify-center font-bold text-slate-800'>
            {contador}
          </p>
       
            <div className='mt-8 flex flex-wrap justify-center'>
                <button onClick={contar} className='mt-8 rounded-lg bg-slate-700 px-5 py-3 font-semibold text-white hover:bg-slate-800 mr-3'>
                    Contar
                </button>

                <button onClick={descontar} disabled={contador === 0} className='mt-8 rounded-lg bg-slate-700 px-5 py-3 font-semibold text-white hover:bg-slate-800 mr-3 disabled:cursor-not-allowed disabled:opacity-40'>
                    Descontar
                </button>
                
                        <button
                          onClick={() => navigate('/')}
                          className="mt-8 rounded-lg bg-slate-700 px-5 py-3 font-semibold text-white hover:bg-slate-800"
                        >
                          ← Voltar
                        </button>
            </div>

      </div>

    </main>
  )
}

export default ContadorPage