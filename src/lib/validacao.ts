export const TAMANHO_MINIMO_SENHA = 6;

export function emailValido(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validarCadastro(nome: string, email: string, senha: string): string | null {
  if (nome.trim().length < 2) return "Informe seu nome";
  if (!email.trim()) return "Informe seu e-mail";
  if (!emailValido(email)) return "E-mail inválido";
  if (senha.length < TAMANHO_MINIMO_SENHA) return `A senha precisa ter pelo menos ${TAMANHO_MINIMO_SENHA} caracteres`;
  return null;
}
