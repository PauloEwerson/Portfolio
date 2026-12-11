import React from "react";
import { Col, Row } from "react-bootstrap";
import { GrMysql } from "react-icons/gr";
import { DiReact, DiNodejs, DiPython } from "react-icons/di";
import {
  SiUipath,
  SiScikitlearn,
  SiJavascript,
  SiTypescript,
  SiPostgresql,
  SiDotnet,
  SiDocker,
} from "react-icons/si";
import styles from "./styles.module.css";

const grupos = [
  {
    titulo: "Automação RPA",
    descricao:
      "UiPath Studio, Orchestrator, REFramework, UiPath Testing e OCR, aplicados a processos do setor financeiro com integração de APIs e tratamento de exceções.",
    tecnologias: [{ nome: "UiPath RPA", Icone: SiUipath }],
  },
  {
    titulo: "Dados e Machine Learning",
    descricao:
      "Python, scikit-learn, LightGBM, pandas e SQL, com engenharia de features, modelos de classificação e governança de dados.",
    tecnologias: [
      { nome: "Python", Icone: DiPython },
      { nome: "Machine Learning", Icone: SiScikitlearn },
      { nome: "MySQL", Icone: GrMysql },
      { nome: "PostgreSQL", Icone: SiPostgresql },
    ],
  },
  {
    titulo: "Desenvolvimento e Integrações",
    descricao:
      "APIs REST, JavaScript e TypeScript, React, Node.js, C# e .NET, Git e Docker, base construída em soluções web e integrações entre sistemas.",
    tecnologias: [
      { nome: "JavaScript", Icone: SiJavascript },
      { nome: "TypeScript", Icone: SiTypescript },
      { nome: "React", Icone: DiReact },
      { nome: "Node.js", Icone: DiNodejs },
      { nome: ".NET", Icone: SiDotnet },
      { nome: "Docker", Icone: SiDocker },
    ],
  },
];

function Techstack() {
  return (
    <Row className={styles.grupos}>
      {grupos.map((grupo) => (
        <Col key={grupo.titulo} md={4} className={styles.grupo}>
          <h2 className={styles.titulo}>{grupo.titulo}</h2>
          <p className={styles.descricao}>{grupo.descricao}</p>
          <div className={styles.icones}>
            {grupo.tecnologias.map(({ nome, Icone }) => (
              <span key={nome} className={styles.icone} title={nome}>
                <Icone aria-label={nome} />
              </span>
            ))}
          </div>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
