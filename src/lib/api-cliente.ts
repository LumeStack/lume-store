export type RespostaApi<T> = { ok: true; dados: T } | { ok: false; erro: string; status: number };

export async function chamarApi<T>(url: string, metodo = "GET", corpo?: unknown): Promise<RespostaApi<T>> {
  try {
    const resposta = await fetch(url, {
      method: metodo,
      headers: corpo === undefined ? undefined : { "Content-Type": "application/json" },
      body: corpo === undefined ? undefined : JSON.stringify(corpo),
      cache: "no-store",
    });
    const dados = await resposta.json().catch(() => ({}));
    if (!resposta.ok) {
      return { ok: false, erro: dados?.erro ?? "Algo deu errado. Tente de novo.", status: resposta.status };
    }
    return { ok: true, dados: dados as T };
  } catch {
    return { ok: false, erro: "Sem conexão com a loja. Tente de novo.", status: 0 };
  }
}
