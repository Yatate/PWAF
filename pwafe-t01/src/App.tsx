//import { useState } from 'react'
//import heroImg from './assets/hero.png'
//import reactLogo from './assets/react.svg'
//import viteLogo from './assets/vite.svg'
import './App.css'

type Aluno = {
  nome: string,
  curso: string,
  cidade: string,
  ano: number,
  interesses: string[]
}

function App() {

  const aluno: Aluno = {
    nome: 'Gonçalo Pereira',
    curso: 'Desenvolvimento de Software',
    cidade: 'Porto',
    ano: 2,
    interesses: ['Programação', 'Gaming', 'Anime']
  }

  // const uc

  const uc = {
    sigla: 'PWAF',
    nome: 'Programação Web Avançada e Frameworks',
    horas: 50
  }

  return (
    // min h-screen bg-slate-100 p-8 é um conjunto de classes do Tailwind CSS que define o estilo do elemento <main>:
    // min-h-screen: Define a altura mínima do elemento como a altura total da tela (viewport). Isso garante que o elemento ocupe pelo menos toda a altura da janela do navegador.
    // bg-slate-100: Define a cor de fundo do elemento como um tom claro de cinza (slate) com intensidade 100. O Tailwind CSS fornece uma paleta de cores predefinida, e "slate-100" é uma dessas cores.
    // p-8: Define o preenchimento (padding) interno do elemento em todas as direções (topo, direita, inferior e esquerda) como 2rem (32px). O valor "8" corresponde a uma escala de espaçamento definida pelo Tailwind CSS.
    <main className="min-h-screen bg-slate-100 p-8">
      {/* Informações do aluno */}

      <section className="mx-auto mb-8 max-w-md rounded-2x1 bg-white p-6 shadow-lg">
        <div className="mb-4">
          <span className="text-sm font-medium uppercase tracking-wide text-sky-600 bg-sky-100 px-2 py-1 rounded-full">
            Informações do Aluno
            </span>
            <h1 className="mt-1 text-3xl font-bold text-slate-900">
            {aluno.nome}
          </h1>
        </div>

        <div className="space-y-2 text-slate-600">
          <p className="text-lg">
            <span className="font-semibold text-slate-800">Curso:</span>{" "}
            {aluno.curso}
          </p>

          <p className="text-base">
            <span className="font-semibold text-slate-800">Ano:</span>{" "}
            {aluno.ano}º ano
          </p>
        </div>

        <div className="mt-5 border-t border-slate-200 pt-4">
          <p className="mb-3 text-sm font-semibold text-slate-700">
            Interesses
          </p>

            
            <div className="flex flex-wrap gap-2">
            {aluno.interesses?.map((interesse) => (
              <span
                key={interesse}
                className="rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-700"
              >
                {interesse}
              </span>
            ))}
          </div>
          
        </div>
      </section>
    </main>
     

  )  
}

export default App
