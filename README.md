# Festa em Lista

Versão inicial em desenvolvimento.

Convidados, compras e orçamento. Aplicação local de linha de comando.

## Requisitos e uso

Use Node.js 24 e PowerShell 7. Na primeira execução, escolha um caminho novo. O arquivo `dados.json` ainda não deve existir. O aplicativo cria esse arquivo ao salvar a primeira alteração. Listar consulta sem escrever. Se já houver um plano salvo, use outro nome em todos os comandos para manter os dados separados.

Na pasta do projeto, execute nesta ordem.

```powershell
node app.ts dados.json '{"acao":"orcamento","valor":100}'
node app.ts dados.json '{"acao":"convidado","nome":"Ana"}'
node app.ts dados.json '{"acao":"compra","item":"Bolo","valor":45}'
node app.ts dados.json '{"acao":"listar"}'
```

O primeiro argumento indica onde salvar os dados da festa. O segundo contém a ação em JSON. Para continuar, reutilize o arquivo gerado pelo programa. Um arquivo de zero bytes ou com JSON inválido será recusado. Se isso acontecer, preserve o original e restaure uma cópia válida em outro caminho.

## Testes

```powershell
node teste.ts
```

## Limites

O saldo abate as compras do orçamento, com arredondamento para centavos por compra. Os valores usam a mesma moeda.

## Evidência de teste

A suíte e o roteiro CLI com Node.js 24.19.0 no Windows conferiram arredondamento de 1,005 para 1,01, saldo negativo válido, consulta sem escrita, teto e rejeição de histórico incompatível.

## Pendências e privacidade

Orçamento e compras aceitam até 9999999999,99 por valor. Se houver fração de centavo, o valor decimal do número recebido é arredondado ao centavo mais próximo, com meio centavo para cima. A soma usa centavos inteiros e a saída numérica só é emitida se representar o total e saldo em centavos. Use arquivo gerado pelo aplicativo e mantenha backups privados. O uso simultâneo e a interrupção de escrita seguem sem ensaio.

## Contribuição e licença

Use itens, valores e convidados fictícios. Consulte a [licença MIT](LICENSE).
