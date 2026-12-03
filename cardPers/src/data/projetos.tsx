export type Projeto = {
  id: number
  nome: string
  descricao: string
  tecnologias: string[]
  concluido: boolean
}

export const projetos: Projeto[] = [
    {
          id: 1,
    nome: 'Cartão de Perfil',
    descricao: 'Primeiro ecrã em React com Tailwind',
    tecnologias: ['React','Tailwind'],
    concluido: true, },
{
    id: 2,
    nome: 'LarpGPT',
    descricao: 'Chatbot para LARP',
    tecnologias: ['React','Tailwind','OpenAI'],
    concluido: false, },
    {
        id: 3,
        nome: 'Portfólio',
        descricao: 'Portfólio pessoal em React com Tailwind',
        tecnologias: ['React','Tailwind'],
        concluido: false, }
    
 ]