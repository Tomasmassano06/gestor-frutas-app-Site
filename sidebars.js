// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

 @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  tutorialSidebar: [
    {
      type: 'category',
      label: '📖 Introdução',
      collapsed: false,
      items: [
        'introducao/apresentacao',
        'introducao/objetivos',
        'introducao/tecnologias',
      ],
    },

    {
      type: 'category',
      label: '🍎 Funcionalidades',
      collapsed: true,
      items: [
        'funcionalidades/gestao-frutas',
        'funcionalidades/encomendas',
        'funcionalidades/controlo-stock',
        'funcionalidades/gestao-clientes',
      ],
    },

    {
      type: 'category',
      label: '🏗️ Arquitetura',
      collapsed: true,
      items: [
        'arquitetura/visao-geral',
        'arquitetura/estrutura-projeto',
        'arquitetura/classes',
        'arquitetura/diagramas',
      ],
    },

    {
      type: 'category',
      label: '💻 Desenvolvimento',
      collapsed: true,
      items: [
        'desenvolvimento/instalacao',
        'desenvolvimento/git-github',
        'desenvolvimento/commits',
      ],
    },

    {
      type: 'category',
      label: '📋 Gestão do Projeto',
      collapsed: true,
      items: [
        'gestao-projeto/trello',
        'gestao-projeto/product-backlog',
        'gestao-projeto/sprint-1',
        'gestao-projeto/roadmap',
      ],
    },

    {
      type: 'category',
      label: '🧪 Testes',
      collapsed: true,
      items: [
        'testes/plano-testes',
        'testes/resultados',
      ],
    },

    {
      type: 'category',
      label: '👥 Equipa',
      collapsed: false,
      items: [
        'equipa/equipa-projeto',
      ],
    },

    {
      type: 'category',
      label: '✅ Conclusão',
      collapsed: true,
      items: [
        'conclusao/resultados',
        'conclusao/melhorias-futuras',
      ],
    },
  ],
};

export default sidebars;
