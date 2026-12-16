import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          🍎 Gestão de Frutas 🍏
        </Heading>
        <p className="hero__subtitle">
            🍏 Uma solução inteligente para
            controlo de stock, organização de encomendas
            e gestão de clientes.
            <br />
            🚀 Descobre como desenvolvemos este projeto,
            desde a arquitetura até à gestão colaborativa.
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/introducao/apresentacao">
            📖 Explorar Documentação →
          </Link>
          
          <Link
            className="button button--secondary button--lg"
            href="https://github.com/Tomasmassano06/gestor-frutas-app-Site/commits/desenvolvimento/">
            💻 Ver GitHub →
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Sistema de Gestão de Frutas"
      description="Sistema de Gestão de Frutas: gestão de frutas, clientes, envios.">
      <HomepageHeader />
      <main>
        <section className="container" style={{padding: '4rem 0'}}>
          
           <h2 style={{textAlign: 'center'}}>
            🍏 Funcionalidades do Sistema
           </h2>
           
           <p style={{textAlign: 'center'}}>
            Descobre as principais funcionalidades do nosso projeto.
           </p>
           
           <div className={styles.featureCards}>
            <div className={styles.featureCard}>
              <h3>🍎 Gestão de Frutas</h3>
              <p>
                Permite adicionar, consultar, atualizar e remover frutas do sistema.
              </p>
           </div>
           
           <div className={styles.featureCard}>
            <h3>📦 Gestão de Encomendas</h3>
            <p>
              Organização de encomendas e cálculo
              automático dos valores.
           </p>
          </div>
          
          <div className={styles.featureCard}>
            <h3>📊 Controlo de Stock</h3>
            <p>
              Consulta da disponibilidade das frutas
              e controlo das quantidades existentes.
            </p>
         </div>
         
         <div className={styles.featureCard}>
          <h3>👥 Gestão de Clientes</h3>
          <p>
            Registo e organização dos clientes
            associados às encomendas.
          </p>
         </div>

        </div>
          
          </section>

       <section className="container" style={{padding: '4rem 0'}}>
        
        <h2 style={{textAlign: 'center'}}>
          💻 Desenvolvimento do Projeto
        </h2>
        <p style={{textAlign: 'center'}}>
          Descobre como organizámos, desenvolvemos e
          documentámos o nosso projeto Gestão de Frutas.
        </p>
        
        <div className={styles.featureCards}>
          <div className={styles.featureCard}>
            <h3>🏗️ Arquitetura do Sistema</h3>
            <p>
              Conhece a estrutura do projeto,
              a organização do código e os
              principais componentes da aplicação.
           </p>
         </div>
         
         <div className={styles.featureCard}>
          <h3>📋 Gestão com Trello</h3>
          <p>
            Explora o Product Backlog,
            as histórias de utilizadoras, 
            as sprints e a organização das tarefas.
          </p>
         </div>
         
         <div className={styles.featureCard}>
          <h3>💻 Git e GitHub</h3>
          <p>
            Descobre como utilizámos o GitHub
            para controlar versões,
            realizar commits e colaborar no projeto.
          </p>
         </div>
         
        </div>

         </section>
      </main>
    </Layout>
  );
}
