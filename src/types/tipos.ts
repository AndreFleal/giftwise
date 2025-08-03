export interface Participante {
  nome: string;
  email: string;
  presente: string;
}

export interface ParSorteio {
  de: Participante;
  para: Participante;
}
