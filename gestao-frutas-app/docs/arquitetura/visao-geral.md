---
title: Visão Geral da Arquitetura
---

# Visão Geral da Arquitetura

## Propósito
A arquitetura define a forma como as responsabilidades são distribuídas pela aplicação.

## Separação lógica recomendada
- **Interface:** recebe opções e dados do utilizador.
- **Lógica de negócio:** valida operações e aplica regras de encomendas e stock.
- **Modelo de dados:** representa frutas, clientes e encomendas.
- **Persistência:** guarda e recupera os registos, se existir no projeto.