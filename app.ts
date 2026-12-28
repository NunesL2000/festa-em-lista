type State = {
  gasto?: number;
  saldo?: number;
  orcamento: number;
  convidados: string[];
  compras: { item: string; valor: number }[];
};
const MAXIMO_POR_VALOR = 9_999_999_999.99;

function valorValido(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value)
    && value >= 0 && value <= MAXIMO_POR_VALOR;
}

function centavos(value: number): number {
  const [mantissa, expoente] = value.toExponential().split("e");
  const corte = Number(expoente) + 3;
  if (corte < 0) return 0;
  const digitos = mantissa.replace(".", "").padEnd(corte + 1, "0");
  return Number(digitos.slice(0, corte)) + (digitos[corte] >= "5" ? 1 : 0);
}

export function processar(s: State, a: any): State {
  if (!s || !valorValido(s.orcamento) || !Array.isArray(s.convidados)
      || !s.convidados.every(nome => typeof nome === "string" && nome.trim())
      || !Array.isArray(s.compras) || !s.compras.every(c => c
        && typeof c.item === "string" && c.item.trim() && valorValido(c.valor))) {
    throw Error("Arquivo deve conter um plano de festa válido");
  }
  if (!a || typeof a !== "object") throw Error("Ação inválida");
  let { orcamento, convidados, compras } = s;
  if (a.acao === "orcamento") {
    if (!valorValido(a.valor)) throw Error("Orçamento fora do intervalo permitido");
    orcamento = a.valor;
  } else if (a.acao === "convidado") {
    if (typeof a.nome !== "string" || !a.nome.trim())
      throw Error("Nome inválido");
    convidados = [...convidados, a.nome.trim()];
  } else if (a.acao === "compra") {
    if (
      typeof a.item !== "string" ||
      !a.item.trim() ||
      !valorValido(a.valor)
    )
      throw Error("Compra inválida");
    compras = [...compras, { item: a.item.trim(), valor: a.valor }];
  } else if (a.acao !== "listar") throw Error("Ação inválida");
  const total = compras.reduce((soma, compra) => soma + centavos(compra.valor), 0);
  if (!Number.isSafeInteger(total)) throw Error("Total de compras fora da faixa");
  const saldo = centavos(orcamento) - total;
  if (centavos(total / 100) !== total || (saldo >= 0
    ? centavos(saldo / 100) !== saldo : centavos(-saldo / 100) !== -saldo)) {
    throw Error("Total ou saldo não pode ser representado em centavos na saída");
  }
  return Object.assign(s, { orcamento, convidados, compras, gasto: total / 100, saldo: saldo / 100 });
}
export const inicial = (): State => ({
  orcamento: 0,
  convidados: [],
  compras: [],
});
import { readFileSync, writeFileSync, existsSync } from "node:fs";
if (import.meta.main) {
  try {
    const [arquivo, entrada] = process.argv.slice(2);
    if (!arquivo || !entrada) throw Error("Informe arquivo e JSON");
    const s = existsSync(arquivo)
      ? JSON.parse(readFileSync(arquivo, "utf8"))
      : inicial();
    const acao = JSON.parse(entrada);
    const saida = processar(s, acao);
    if (acao.acao !== "listar") writeFileSync(arquivo, JSON.stringify(saida, null, 2));
    console.log(JSON.stringify(saida));
  } catch (e) {
    console.error((e as Error).message);
    process.exitCode = 1;
  }
}
