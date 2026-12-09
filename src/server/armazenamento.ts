import "server-only";
import { Redis } from "@upstash/redis";

/**
 * Guarda contas, sessões, carrinhos e pedidos.
 * Com as variáveis do Upstash usa Redis; sem elas, usa memória (local e CI).
 */
export interface Armazenamento {
  ler<T>(chave: string): Promise<T | null>;
  gravar<T>(chave: string, valor: T, segundos: number): Promise<void>;
  gravarSeNaoExiste<T>(chave: string, valor: T, segundos: number): Promise<boolean>;
  apagar(chave: string): Promise<void>;
  incrementar(chave: string, segundos: number): Promise<number>;
  apagarComPrefixo(prefixo: string): Promise<number>;
}

class ArmazenamentoRedis implements Armazenamento {
  constructor(private redis: Redis) {}

  async ler<T>(chave: string) {
    return (await this.redis.get<T>(chave)) ?? null;
  }

  async gravar<T>(chave: string, valor: T, segundos: number) {
    await this.redis.set(chave, valor, { ex: segundos });
  }

  async gravarSeNaoExiste<T>(chave: string, valor: T, segundos: number) {
    return (await this.redis.set(chave, valor, { ex: segundos, nx: true })) === "OK";
  }

  async apagar(chave: string) {
    await this.redis.del(chave);
  }

  async incrementar(chave: string, segundos: number) {
    const [valor] = await this.redis.pipeline().incr(chave).expire(chave, segundos, "NX").exec<[number, number]>();
    return valor;
  }

  async apagarComPrefixo(prefixo: string) {
    let cursor = "0";
    let total = 0;
    do {
      const [proximo, chaves] = await this.redis.scan(cursor, { match: `${prefixo}*`, count: 500 });
      cursor = String(proximo);
      if (chaves.length) total += await this.redis.del(...chaves);
    } while (cursor !== "0");
    return total;
  }
}

type Entrada = { valor: string; expiraEm: number };

class ArmazenamentoMemoria implements Armazenamento {
  private dados = new Map<string, Entrada>();

  private atual(chave: string) {
    const entrada = this.dados.get(chave);
    if (!entrada) return undefined;
    if (entrada.expiraEm <= Date.now()) {
      this.dados.delete(chave);
      return undefined;
    }
    return entrada;
  }

  async ler<T>(chave: string) {
    const entrada = this.atual(chave);
    return entrada ? (JSON.parse(entrada.valor) as T) : null;
  }

  async gravar<T>(chave: string, valor: T, segundos: number) {
    this.dados.set(chave, { valor: JSON.stringify(valor), expiraEm: Date.now() + segundos * 1000 });
  }

  async gravarSeNaoExiste<T>(chave: string, valor: T, segundos: number) {
    if (this.atual(chave)) return false;
    await this.gravar(chave, valor, segundos);
    return true;
  }

  async apagar(chave: string) {
    this.dados.delete(chave);
  }

  async incrementar(chave: string, segundos: number) {
    const entrada = this.atual(chave);
    const valor = (entrada ? Number(JSON.parse(entrada.valor)) : 0) + 1;
    this.dados.set(chave, {
      valor: JSON.stringify(valor),
      expiraEm: entrada?.expiraEm ?? Date.now() + segundos * 1000,
    });
    return valor;
  }

  async apagarComPrefixo(prefixo: string) {
    let total = 0;
    for (const chave of [...this.dados.keys()]) {
      if (chave.startsWith(prefixo)) {
        this.dados.delete(chave);
        total++;
      }
    }
    return total;
  }
}

function criar(): Armazenamento {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) return new ArmazenamentoRedis(new Redis({ url, token }));
  return new ArmazenamentoMemoria();
}

const global = globalThis as unknown as { __armazenamentoLume?: Armazenamento };

export const armazenamento: Armazenamento = (global.__armazenamentoLume ??= criar());
