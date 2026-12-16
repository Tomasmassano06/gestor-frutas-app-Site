---
title: Gestão de Encomendas
---

# Gestão de Encomendas

## Objetivo
Apoiar a seleção de frutas para encomenda e o cálculo do valor total.

## Histórias de utilizador
- Como utilizador, quero enviar frutas para clientes.
- Como utilizador, quero que o sistema calcule automaticamente o valor total de uma encomenda.

## Exemplo ilustrativo
| Fruta | Quantidade | Preço unitário | Subtotal |
|---|---:|---:|---:|
| Maçã | 5 kg | 2,00 € | 10,00 € |
| Banana | 3 kg | 1,50 € | 4,50 € |
| Laranja | 2 kg | 2,50 € | 5,00 € |
| **Total** | | | **19,50 €** |

Os valores acima são fictícios e servem apenas para demonstrar o cálculo.

## Regras a validar
1. A quantidade deve ser positiva.
2. O produto deve existir.
3. O stock deve ser suficiente, caso a reserva seja imediata.
4. O total é a soma de `quantidade × preço unitário` de cada linha.
5. A encomenda deve apresentar confirmação ou erro explícito.

## Evidências
Adicionar saída da aplicação e testes de totais e stock insuficiente.