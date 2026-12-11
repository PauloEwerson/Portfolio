import { useState } from "react";
import { Col, Row } from "react-bootstrap";
import { AiFillGithub } from "react-icons/ai";
import {
  SiUipath,
  SiLinux,
  SiInsomnia,
  SiFigma,
  SiJupyter,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import styles from "./styles.module.css";

const ferramentas = [
  { nome: "UiPath Studio", Icone: SiUipath },
  { nome: "VS Code", Icone: VscVscode },
  { nome: "GitHub", Icone: AiFillGithub },
  { nome: "Insomnia", Icone: SiInsomnia },
  { nome: "Jupyter", Icone: SiJupyter },
  { nome: "Linux", Icone: SiLinux },
  { nome: "Figma", Icone: SiFigma },
];

function Toolstack() {
  const [clickedTool, setClickedTool] = useState("");

  const handleIconClick = (toolName) => {
    setClickedTool(clickedTool === toolName ? "" : toolName);
  };

  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {ferramentas.map(({ nome, Icone }) => (
        <Col
          key={nome}
          xs={4}
          md={2}
          className={styles.techIcons}
          onClick={() => handleIconClick(nome)}
        >
          <Icone />
          {clickedTool === nome && <div className={styles.toolName}>{nome}</div>}
        </Col>
      ))}
    </Row>
  );
}

export default Toolstack;
