# Arquitetura do Sistema

## Visão Geral

A aplicação segue uma arquitetura modular que separa as diferentes responsabilidades do sistema.

## Componentes Principais

Módulo Produto

## Responsável por:

Criar produtos;
Editar produtos;
Remover produtos;
Consultar produtos.
Módulo Cliente

## Responsável por:

Registar clientes;
Editar clientes;
Consultar histórico.
Módulo Stock

## Responsável por:

Controlar quantidades;
Atualizar inventário.
Módulo Venda

## Responsável por:

Processar compras;
Gerar totais;
Atualizar stock automaticamente.

## Diagrama Simplificado

Cliente
   │
   ▼
Venda
   │
   ▼
Produto
   │
   ▼
Stock
