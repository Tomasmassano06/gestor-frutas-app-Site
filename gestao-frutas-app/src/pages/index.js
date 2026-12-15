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
            to="/docs/intro">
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
        <section className="container" style={{padding: '4rem 0', textAlign: 'center'}}>
           <h2>O que podes fazer com o nosso sistema?</h2>
           <p>Uma solução simples e eficiente para gerir o teu negócio de frutas.</p>
        </section>
      </main>
    </Layout>
  );
}
