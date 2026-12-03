export type Perfil = {
  nome: string
  curso: string
  ano: string
  interesses: string[]
  procuraEstagio: boolean
}

export const perfil: Perfil = {
    nome: 'Gonçalo Pereira',
    curso: 'DS',
    ano: '2.º ano',
    interesses: ['CSS', 'UI', 'Jogos', 'Anime'],
    procuraEstagio: true,
}