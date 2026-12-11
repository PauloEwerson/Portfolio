import React from "react";
import styles from "./styles.module.css";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../../Assets/perfil-image.png";
import Tilt from "react-parallax-tilt";
import { AiFillGithub, AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

const contatos = [
  {
    nome: "LinkedIn",
    endereco: "https://www.linkedin.com/in/pauloewerson",
    Icone: FaLinkedinIn,
  },
  {
    nome: "E-mail",
    endereco: "mailto:ewersonmrt@gmail.com",
    Icone: AiOutlineMail,
  },
  {
    nome: "GitHub",
    endereco: "https://github.com/PauloEwerson",
    Icone: AiFillGithub,
  },
];

function MySelf() {
  return (
    <Container fluid className={styles.homeAboutSection} id="about">
      <Container>
        <Row>
          <Col md={4} className={styles.myAvtar}>
            <Tilt>
              <img src={myImg} className={styles.imgFluid} alt="Paulo Ewerson" />
            </Tilt>
          </Col>
          <Col md={8} className={styles.homeAboutDescription}>
            <h1 style={{ fontSize: "2.6em" }}>
              Apresentação <span className="green">profissional</span>
            </h1>
            <p className={styles.homeAboutBody}>
              Trabalho como desenvolvedor de TI no{" "}
              <b className="green">Sicredi Evolução</b>, em João Pessoa,
              atuando principalmente com{" "}
              <b className="green">automação de processos com UiPath RPA</b>,
              integração de APIs e projetos de Machine Learning no setor
              financeiro.
              <br />
              <br />
              Possuo a certificação <b className="green">ANBIMA CPA</b>, e
              ela é importante nesse trabalho porque aproxima o
              desenvolvimento da realidade do negócio. Entender produtos,
              serviços e regras do sistema financeiro facilita a comunicação
              com as áreas, a interpretação dos requisitos e o desenho de
              automações aderentes a processos regulados.
              <br />
              <br />
              Sou tecnólogo em Análise e Desenvolvimento de Sistemas e curso
              pós-graduação em{" "}
              <b className="green">
                Inteligência Artificial e Aprendizado de Máquina
              </b>{" "}
              na PUC Minas. No dia a dia, trabalho com UiPath, Python, APIs
              REST e Machine Learning, com base também em JavaScript e React.
            </p>
          </Col>
        </Row>
        <Row>
          <Col md={12} className={styles.homeAboutSocial}>
            <h1>Contato</h1>
            <p>
              Você pode falar comigo pelo{" "}
              <a href="mailto:ewersonmrt@gmail.com" className="green">
                ewersonmrt@gmail.com
              </a>{" "}
              ou pelo LinkedIn.
            </p>
            <ul className={styles.homeAboutSocialLinks}>
              {contatos.map(({ nome, endereco, Icone }) => (
                <li key={nome} className={styles.socialIcons}>
                  <a
                    href={endereco}
                    target={endereco.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    className={styles.homeSocialIcons}
                    aria-label={nome}
                    title={nome}
                  >
                    <Icone />
                  </a>
                </li>
              ))}
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default MySelf;
