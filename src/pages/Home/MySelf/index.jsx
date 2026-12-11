import React from "react";
import styles from './styles.module.css';
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../../Assets/perfil-image.png";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

const mySelf = () => {
  return (
    <Container fluid className={styles.homeAboutSection} id="about">
      <Container>
        <Row>
        <Col md={4} className={styles.myAvtar}>
            <Tilt>
              <img src={myImg} className={styles.imgFluid} alt="avatar" />
            </Tilt>
          </Col>
          <Col md={8} className={styles.homeAboutDescription}>
            <h1 style={{ fontSize: "2.6em" }}>
              Deixa eu <span className="green"> me apresentar </span> melhor
            </h1>
            <p className={styles.homeAboutBody}>
              Sou apaixonado por programação e pela possibilidade de resolver problemas com ela.
              (Além de ser a forma mais próxima de ter super poderes), eu acho... 🤷‍♂️
              <br />
              <br />
              Trabalho como desenvolvedor de TI no <b className="green">Sicredi Evolução</b>, em
              João Pessoa, atuando principalmente com{" "}
              <i>
                <b className="green">automação inteligente com UiPath RPA</b>
              </i>
              , integração de APIs e projetos de Machine Learning no setor financeiro.
              <br />
              <br />
              Sou formado em Análise e Desenvolvimento de Sistemas e estou cursando
              pós-graduação em{" "}
              <i>
                <b className="green">Inteligência Artificial e Aprendizado de Máquina</b>
              </i>{" "}
              na PUC Minas.
              <br />
              <br />
              No dia a dia, trabalho com <b className="green">UiPath</b>,{" "}
              <b className="green">Python</b>, <b className="green">APIs REST</b> e{" "}
              <b className="green">Machine Learning</b>, sem deixar de lado a base em
              JavaScript e React construída ao longo da minha trajetória.
            </p>
          </Col>
        </Row>
        <Row>
          <Col md={12} className={styles.homeAboutSocial}>
            <h1>ME ENCONTRE</h1>
            <p>
            Sinta-se livre para <span className="green">se conectar </span>comigo
            </p>
            <ul className={styles.homeAboutSocialLinks}>
              <li className={styles.socialIcons}>
                <a
                  href="https://github.com/PauloEwerson"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.homeSocialIcons}
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className={styles.socialIcons}>
                <a
                  href="https://www.linkedin.com/in/PauloEwerson/"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.homeSocialIcons}
                >
                  <FaLinkedinIn />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default mySelf;
