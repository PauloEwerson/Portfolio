import React from "react";
import { Col, Row } from "react-bootstrap";
import styles from "./styles.module.css";

const formacoes = [
  "Pós-graduação Lato Sensu em Inteligência Artificial e Aprendizado de Máquina, PUC Minas, em andamento (2026 a 2027).",
  "Tecnólogo em Análise e Desenvolvimento de Sistemas, UNOPAR, 2018 a 2020.",
  "Transforma Dev, C# e .NET, Ada, 2023 a 2024.",
  "Desenvolvimento Web Full-Stack, Trybe, 2021 a 2023.",
  "Técnico Integrado em Manutenção e Suporte em Informática, IFPB, 2011 a 2014.",
];

function Education() {
  return (
    <Row className={styles.section}>
      <Col md={6} className={styles.item}>
        <h2 className={styles.titulo}>Formação</h2>
        <ul className={styles.lista}>
          {formacoes.map((formacao) => (
            <li key={formacao}>{formacao}</li>
          ))}
        </ul>
      </Col>
      <Col md={6} className={styles.item}>
        <h2 className={styles.titulo}>Certificações</h2>
        <div className={styles.destaque}>
          <p className={styles.certificacao}>ANBIMA CPA</p>
          <p>
            Certificação do mercado financeiro, atualizada no novo modelo da
            ANBIMA. Possuir essa certificação é importante no meu trabalho
            porque o conhecimento de produtos, serviços e regras do sistema
            financeiro facilita a comunicação com as áreas de negócio e a
            construção de automações aderentes a processos regulados.
          </p>
        </div>
        <ul className={styles.lista}>
          <li>RPA com UiPath, Data Science Academy, 2025.</li>
        </ul>
      </Col>
    </Row>
  );
}

export default Education;
