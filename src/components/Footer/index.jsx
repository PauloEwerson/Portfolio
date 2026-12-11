import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { AiFillGithub, AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import styles from "./styles.module.css";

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

function Footer() {
  const year = new Date().getFullYear();

  return (
    <Container fluid className={styles.footer}>
      <Row>
        <Col md="4" className={styles.footerCopywright}>
          <h3>Paulo Ewerson</h3>
        </Col>
        <Col md="4" className={styles.footerCopywright}>
          <h3>
            <a href="mailto:ewersonmrt@gmail.com" className={styles.email}>
              ewersonmrt@gmail.com
            </a>
          </h3>
          <h3>Copyright © {year}</h3>
        </Col>
        <Col md="4" className={styles.footerBody}>
          <ul className={styles.footerIcons}>
            {contatos.map(({ nome, endereco, Icone }) => (
              <li key={nome} className={styles.socialIcons}>
                <a
                  href={endereco}
                  style={{ color: "white" }}
                  target={endereco.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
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
  );
}

export default Footer;
