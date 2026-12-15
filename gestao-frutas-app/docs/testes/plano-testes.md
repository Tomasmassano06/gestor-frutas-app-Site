---
title: Plano de Testes
---

# Plano de Testes

## Estratégia
Validar as principais operações através de cenários normais, limites e erros.

| ID | Cenário | Entrada | Resultado esperado |
|---|---|---|---|
| T01 | Criar fruta | Nome e atributos válidos | Registo criado |
| T02 | Criar fruta inválida | Nome vazio | Erro de validação |
| T03 | Pesquisar fruta | Nome existente | Resultado apresentado |
| T04 | Atualizar fruta | ID válido e novos dados | Registo atualizado |
| T05 | Remover fruta | ID válido | Registo removido |
| T06 | Consultar stock | Produto existente | Quantidade apresentada |
| T07 | Encomendar acima do stock | Quantidade excessiva | Operação rejeitada |
| T08 | Calcular total | 2 × 3,50 € + 1 × 2,00 € | 9,00 € |
| T09 | Associar cliente | Cliente existente | Associação correta |

## Execução
Para cada caso, registar data, versão do código, passos, resultado obtido, estado e evidência. Não marcar testes como aprovados sem execução.