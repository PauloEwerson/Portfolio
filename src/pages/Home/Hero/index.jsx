import React from "react";
import styles from './styles.module.css';
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../../../components/Particle";
import Type from "./Type";
import heroImage from "../../../Assets/heroImage.svg";
import MySelf from '../MySelf'

function Home() {
  return (
    <section>
      <Container fluid className={styles.heroSection} id="home">
        <Particle />
        <Container className={styles.homeContent}>
          <Row>
            <Col md={7} className={styles.homeHeader}>
              <h1 className={styles.heroheading}>Olá,</h1>

              <h1 className={styles.heroHeadingName}>
                EU SOU
                <strong className={styles.mainName}> PAULO EWERSON </strong>
              </h1>

              <h2 className={styles.mainJob}>
                Desenvolvedor
                <strong className={styles.mainName}> RPA UiPath </strong>
              </h2>

              <p className={styles.heroCredibility}>
                Automação e Machine Learning no setor financeiro, com
                certificação ANBIMA CPA-10.
              </p>

              <div className={styles.heroType}>
                <Type />
              </div>
            </Col>

            <Col md={5} className={styles.heroCol}>
              <img
                src={heroImage}
                alt="imagem inicial"
                className="img-fluid"
                style={{ maxHeight: "450px" }}
              />
            </Col>
          </Row>
        </Container>
      </Container>
      <MySelf />
    </section>
  );
}
export default Home;
