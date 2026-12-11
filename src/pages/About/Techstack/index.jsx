import { useState } from "react";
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

const tecnologias = [
  { nome: "UiPath RPA", Icone: SiUipath },
  { nome: "Python", Icone: DiPython },
  { nome: "Machine Learning", Icone: SiScikitlearn },
  { nome: "JavaScript", Icone: SiJavascript },
  { nome: "TypeScript", Icone: SiTypescript },
  { nome: "React", Icone: DiReact },
  { nome: "Node.js", Icone: DiNodejs },
  { nome: ".NET", Icone: SiDotnet },
  { nome: "MySQL", Icone: GrMysql },
  { nome: "PostgreSQL", Icone: SiPostgresql },
  { nome: "Docker", Icone: SiDocker },
];

function Techstack() {
  const [clickedTech, setClickedTech] = useState("");

  const handleIconClick = (techName) => {
    setClickedTech(clickedTech === techName ? "" : techName);
  };

  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {tecnologias.map(({ nome, Icone }) => (
        <Col
          key={nome}
          xs={4}
          md={2}
          className={styles.techIcons}
          onClick={() => handleIconClick(nome)}
        >
          <Icone />
          {clickedTech === nome && <div className={styles.techName}>{nome}</div>}
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
