import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "../../components/ProjectCards";
import Particle from "../../components/Particle";
import PEDIDOS from "../../Assets/Projects/pedidos.png";
import CEED from "../../Assets/Projects/ceed.png";
import TFC from "../../Assets/Projects/TFC.png";
import { SiUipath, SiScikitlearn } from "react-icons/si";
import { TbScan } from "react-icons/tb";
import { FaChartBar } from "react-icons/fa";
import styles from "./styles.module.css";

const projetosProfissionais = [
  {
    icone: SiUipath,
    title: "Automação RPA com UiPath e APIs",
    description:
      "Automação de processos no setor financeiro com UiPath, utilizando REFramework, filas no Orchestrator e integração com APIs REST. O robô processa transações de forma estruturada, com tratamento de exceções, registros de execução e testes automatizados.",
  },
  {
    icone: TbScan,
    title: "Processamento de Documentos com OCR",
    description:
      "Robô RPA para processamento de documentos com OCR, com validação dos arquivos recebidos, organização das etapas de leitura e tratamento de exceções, reduzindo o trabalho manual de conferência e preparação de documentos.",
  },
  {
    icone: SiScikitlearn,
    title: "Machine Learning para Detecção de Fraude",
    description:
      "Pipeline de Machine Learning e MLOps em Python voltado à detecção de fraude no setor financeiro, com engenharia de features, modelos de classificação, seleção do melhor modelo e cuidados de governança e proteção de dados.",
  },
];

const projetosAnteriores = [
  {
    icone: FaChartBar,
    title: "Ranking de Recargas",
    description:
      "Sistema interno de acompanhamento de recargas de celulares pré-pagos em relação à meta mensal, com dashboard, ranking de vendedores, cadastro de operadores, importação de CSV e relatório. Versão completa com front-end em React, backend em PHP e banco MariaDB. A demonstração pública usa dados fictícios.",
    ghLink: "https://github.com/PauloEwerson/controle_recargas",
    demoLink: "https://controle-recargas-demo.netlify.app",
  },
  {
    imgPath: PEDIDOS,
    title: "Controle de Pedidos",
    description:
      "Sistema interno de gerenciamento de pedidos por cliente e data, com agrupamento e visão organizada das informações. Desenvolvido com PHP e JavaScript durante a atuação na área de TI do varejo.",
  },
  {
    imgPath: CEED,
    title: "CEED",
    description:
      "Site institucional em React com Tailwind CSS, criado para apresentar a escola e suas informações ao público.",
    ghLink: "https://github.com/PauloEwerson/ceed-web",
    demoLink: "https://ceed.com.br/",
  },
  {
    imgPath: TFC,
    title: "Trybe Futebol Clube",
    description:
      "Aplicação de partidas e classificações de futebol desenvolvida na formação em desenvolvimento web, com integração entre front-end, back-end e banco de dados usando Docker Compose.",
    ghLink: "https://github.com/PauloEwerson/TFC-Trybe-Futebol-Clube",
  },
];

function ListaDeProjetos({ projetos }) {
  return (
    <Row className={styles.row}>
      {projetos.map((projeto) => (
        <Col key={projeto.title} md={4} className={styles.projectCard}>
          <ProjectCard {...projeto} />
        </Col>
      ))}
    </Row>
  );
}

function Projects() {
  return (
    <Container fluid className={styles.projectSection}>
      <Particle />
      <Container>
        <h1 className={styles.projectHeading}>
          Projetos <strong className="green">profissionais</strong>
        </h1>
        <p>
          Projetos da minha atuação atual com automação, integração de APIs e
          Machine Learning no setor financeiro, descritos de forma resumida.
        </p>
        <ListaDeProjetos projetos={projetosProfissionais} />

        <h2 className={styles.projectHeading}>
          Projetos <strong className="green">anteriores</strong>
        </h2>
        <p>
          Trabalhos de etapas anteriores da trajetória, incluindo soluções
          internas e projetos de formação.
        </p>
        <ListaDeProjetos projetos={projetosAnteriores} />
      </Container>
    </Container>
  );
}

export default Projects;
