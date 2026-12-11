import React from "react";
import { Col, Row } from "react-bootstrap";
import styles from "./styles.module.css";

const experiencias = [
  {
    cargo: "Desenvolvedor de TI",
    empresa: "Sicredi Evolução, João Pessoa",
    periodo: "Dezembro de 2024 até o momento. Desenvolvedor IV desde julho de 2026.",
    entregas: [
      "Automação de processos com UiPath RPA, integração de APIs REST, filas no Orchestrator, REFramework e testes automatizados.",
      "Robô de processamento de documentos com OCR, validação de arquivos e tratamento de exceções.",
      "Pipeline de Machine Learning e MLOps em Python para detecção de fraude, com governança e proteção de dados.",
    ],
  },
  {
    cargo: "Assistente de TI e Desenvolvedor",
    empresa: "Atacadão, Patos",
    periodo: "Maio de 2017 a dezembro de 2024.",
    entregas: [
      "Suporte de TI, monitoramento de servidores, backups, atendimento de chamados e gestão de perfis de usuários.",
      "Desenvolvimento de soluções internas web para controle de pedidos e acompanhamento de recargas.",
    ],
  },
];

function Experience() {
  return (
    <Row className={styles.section}>
      {experiencias.map((experiencia) => (
        <Col key={experiencia.empresa} md={6} className={styles.item}>
          <h2 className={styles.cargo}>{experiencia.cargo}</h2>
          <p className={styles.empresa}>{experiencia.empresa}</p>
          <p className={styles.periodo}>{experiencia.periodo}</p>
          <ul className={styles.lista}>
            {experiencia.entregas.map((entrega) => (
              <li key={entrega}>{entrega}</li>
            ))}
          </ul>
        </Col>
      ))}
    </Row>
  );
}

export default Experience;
