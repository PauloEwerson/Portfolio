import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";
import styles from './styles.module.css';

function AboutCard() {
  return (
    <Card className={styles.quoteCardView}>
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Olá, eu sou <span className="green">Paulo Ewerson, </span>
            natural da <span className="green"> morada do sol</span> Patos-PB e
            morando em <span className="green">João Pessoa-PB</span> desde dezembro de 2024.
            <br />Dei os primeiros passos na programação em 2011
            no curso técnico de Manutenção e Suporte em Informática do Instituto
            Federal da Paraíba e desde então venho me aperfeiçoando.
            <br />
            <br />
            Atuei por mais de sete anos na área de TI do Atacadão, em Patos, com
            suporte e desenvolvimento de soluções internas web. Hoje sou desenvolvedor
            de TI no Sicredi Evolução, trabalhando principalmente com automação de
            processos com UiPath RPA, integração de APIs e Machine Learning no setor
            financeiro.
            <br />
            <br />
            Sou tecnólogo em Análise e Desenvolvimento de Sistemas pela UNOPAR, com
            formações complementares em desenvolvimento web full-stack e em C#/.NET.
            Atualmente curso pós-graduação em Inteligência Artificial e Aprendizado
            de Máquina na PUC Minas. Também possuo certificações em RPA com UiPath e
            ANBIMA CPA-10.
            <br />
            <br />
            Além de codar, algumas outras atividades que eu curto fazer:
          </p>
          <ul>
            <li className={styles.aboutActivity}>
              <ImPointRight /> Estar com os amigos
            </li>
            <li className={styles.aboutActivity}>
              <ImPointRight /> Tocar violão
            </li>
            <li className={styles.aboutActivity}>
              <ImPointRight /> Assistir Stand Up Comedy
            </li>
          </ul>

          <p className="green">
            "Minha paixão por aprender coisas novas me impulsiona a criar conexões significativas 
            com pessoas e tecnologias, expandindo constantemente meu conhecimento e horizontes."{" "}
          </p>
          <footer className={styles.blockquoteFooter}>(Paulo Ewerson)</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
