import "server-only";

/**
 * Os dados dos alunos vivem em "ciclos" semanais. Toda segunda-feira (horário de
 * Brasília) começa um ciclo novo e vazio: as chaves antigas deixam de ser lidas e
 * expiram sozinhas. Só as contas de teste padrão, que ficam no código, continuam.
 */
export const VALIDADE_SEGUNDOS = 15 * 24 * 60 * 60;

function segundaFeiraDaSemana(agora: Date): string {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  }).formatToParts(agora);
  const pegar = (tipo: string) => partes.find((p) => p.type === tipo)!.value;
  const dias = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(pegar("weekday"));
  const data = new Date(Date.UTC(Number(pegar("year")), Number(pegar("month")) - 1, Number(pegar("day"))));
  data.setUTCDate(data.getUTCDate() - dias);
  return data.toISOString().slice(0, 10);
}

export function cicloAtual(agora = new Date()): string {
  return segundaFeiraDaSemana(agora);
}

export function chave(...partes: string[]): string {
  return ["ls", cicloAtual(), ...partes].join(":");
}

export function prefixoDoCiclo(): string {
  return `ls:${cicloAtual()}:`;
}
