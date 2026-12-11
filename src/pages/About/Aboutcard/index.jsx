import React from "react";
import Card from "react-bootstrap/Card";
import styles from "./styles.module.css";

function AboutCard() {
  return (
    <Card className={styles.quoteCardView}>
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Olá, eu sou <span className="green">Paulo Ewerson</span>, natural
            de Patos-PB e morando em{" "}
            <span className="green">João Pessoa-PB</span> desde dezembro de
            2024.
            <br />
            <br />
            Comecei na área de tecnologia em 2011, no curso técnico de
            Manutenção e Suporte em Informática do Instituto Federal da
            Paraíba. Atuei por mais de sete anos na área de TI do Atacadão, em
            Patos, com suporte e desenvolvimento de soluções internas web.
            <br />
            <br />
            Hoje sou desenvolvedor de TI no Sicredi Evolução, trabalhando
            principalmente com automação de processos com UiPath RPA,
            integração de APIs e Machine Learning no setor financeiro.
            Possuo a certificação <b className="green">ANBIMA CPA</b>, que
            ajuda a entender melhor os produtos e as regras desse ambiente e
            facilita a comunicação com as áreas de negócio na hora de
            traduzir necessidades em automações e integrações bem
            desenhadas.
            <br />
            <br />
            Sou tecnólogo em Análise e Desenvolvimento de Sistemas pela
            UNOPAR e curso pós-graduação em Inteligência Artificial e
            Aprendizado de Máquina na PUC Minas.
          </p>

          <p className="green">
            "Minha paixão por aprender coisas novas me impulsiona a criar
            conexões significativas com pessoas e tecnologias, expandindo
            constantemente meu conhecimento e horizontes."
          </p>
          <footer className={styles.blockquoteFooter}>(Paulo Ewerson)</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
