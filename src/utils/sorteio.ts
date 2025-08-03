import { Participante, ParSorteio } from "../types/tipos";

function shuffle<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export function sortearParticipantes(
  participantes: Participante[]
): ParSorteio[] {
  if (participantes.length < 2) {
    throw new Error(
      "É necessário pelo menos 2 participantes para realizar o sorteio"
    );
  }

  let sorteioValido = false;
  let resultado: ParSorteio[] = [];

  while (!sorteioValido) {
    const participantesEmbaralhados = shuffle(participantes);
    sorteioValido = true;
    resultado = [];

    for (let i = 0; i < participantes.length; i++) {
      const de = participantes[i];
      const para = participantesEmbaralhados[i];

      if (de === para) {
        sorteioValido = false;
        break;
      }

      resultado.push({ de, para });
    }
  }

  return resultado;
}
