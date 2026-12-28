import assert from "node:assert/strict";
import { inicial, processar } from "./app.ts";
const s = inicial();
processar(s, { acao: "orcamento", valor: 100 });
processar(s, { acao: "convidado", nome: "Ana" });
processar(s, { acao: "compra", item: "Bolo", valor: 45 });
assert.equal(s.compras[0].valor, 45);
assert.throws(() => processar(s, { acao: "compra", item: "X", valor: -1 }));
console.log("Testes aprovados");

assert.equal(s.gasto, 45);
assert.equal(s.saldo, 55);
processar(s, { acao: "compra", item: "Doces", valor: 56.25 });
assert.equal(s.saldo, -1.25);

const arredondado = inicial();
processar(arredondado, { acao: "orcamento", valor: 2 });
processar(arredondado, { acao: "compra", item: "Amostra", valor: 1.005 });
assert.equal(arredondado.gasto, 1.01);
assert.equal(arredondado.saldo, 0.99);
const anterior = JSON.stringify(arredondado);
assert.throws(() => processar(arredondado, { acao: "compra", item: "Fora da faixa", valor: 1e12 }));
assert.equal(JSON.stringify(arredondado), anterior);
assert.throws(() => processar({ ...inicial(), convidados: null }, { acao: "listar" }));
const comprasExtremas = Array.from({ length: 10_000 }, () => ({ item: "Amostra", valor: 9999999999.99 }));
assert.throws(() => processar({ ...inicial(), compras: comprasExtremas }, { acao: "listar" }), /Total/);
