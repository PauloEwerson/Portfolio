import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../../components/Particle";
import styles from "./styles.module.css";
import Aboutcard from "./Aboutcard";
import laptopImg from "../../Assets/about.png";
import Experience from "./Experience";
import Education from "./Education";
import Techstack from "./Techstack";
import Toolstack from "./Toolstack";

function About() {
  return (
    <Container fluid className={styles.aboutSection}>
      <Particle />
      <Container>
        <Row style={{ justifyContent: "center", padding: "10px" }}>
          <Col
            md={7}
            style={{
              justifyContent: "center",
              paddingTop: "30px",
              paddingBottom: "50px",
            }}
          >
            <h1 className={styles.title}>
              Quem <strong className="purple">Sou Eu</strong>
            </h1>
            <Aboutcard />
          </Col>
          <Col
            md={5}
            style={{ paddingTop: "120px", paddingBottom: "50px" }}
            className="about-img"
          >
            <img src={laptopImg} alt="Ilustração de trabalho com tecnologia" className="img-fluid" />
          </Col>
        </Row>

        <h1 className="project-heading">
          Experiência <strong className="green">profissional</strong>
        </h1>
        <Experience />

        <h1 className="project-heading">
          Formação e <strong className="green">certificações</strong>
        </h1>
        <Education />

        <h1 className="project-heading">
          Habilidades <strong className="green">profissionais</strong>
        </h1>
        <Techstack />

        <h1 className="project-heading">
          <strong className="green">Ferramentas</strong> que utilizo
        </h1>
        <Toolstack />
      </Container>
    </Container>
  );
}

export default About;
