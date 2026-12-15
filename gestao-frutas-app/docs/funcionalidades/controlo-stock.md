---
title: Controlo de Stock
---

# Controlo de Stock

## Objetivo
Permitir consultar a disponibilidade de frutas e evitar encomendas acima das quantidades disponíveis.

## História de utilizador
Como cliente, quero saber se existe stock para perceber se consigo comprar um produto.

## Regras propostas
- O stock não pode ser negativo.
- As quantidades devem usar uma unidade consistente, por exemplo kg ou unidades.
- A disponibilidade deve ser verificada antes de confirmar uma encomenda.
- A atualização de stock deve refletir operações efetivamente confirmadas.

## Cenários de teste
| Cenário | Resultado esperado |
|---|---|
| Stock suficiente | Encomenda permitida |
| Stock insuficiente | Mensagem de indisponibilidade |
| Produto inexistente | Mensagem de produto não encontrado |
| Quantidade zero ou negativa | Entrada rejeitada |

## Evoluções possíveis
Alertas de stock mínimo e histórico de movimentos.