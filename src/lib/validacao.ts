export const TAMANHO_MINIMO_SENHA = 6;

export function emailValido(email: string, formatoCompleto = true): boolean {
  const formato = formatoCompleto ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/ : /^[^\s@]+@/;
  return formato.test(email.trim());
}

export function validarCadastro(nome: string, email: string, senha: string, formatoCompleto = true): string | null {
  if (nome.trim().length < 2) return "Informe seu nome";
  if (!email.trim()) return "Informe seu e-mail";
  if (!emailValido(email, formatoCompleto)) return "E-mail inválido";
  if (senha.length < TAMANHO_MINIMO_SENHA) return `A senha precisa ter pelo menos ${TAMANHO_MINIMO_SENHA} caracteres`;
  return null;
}
