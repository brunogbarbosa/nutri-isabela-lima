import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Emagrecimento", detail: "Acompanhamento nutricional voltado ao emagrecimento, com plano alimentar e estratégias para a vida real — sem depender de perfeição.", Icon: LeafIcon },
  { title: "Definição corporal", detail: "Alimentação alinhada ao treino e à rotina para cuidar da composição corporal ao longo do processo.", Icon: MotionIcon },
  { title: "Canetas emagrecedoras", detail: "Suporte nutricional durante o uso de canetas emagrecedoras, com atenção à alimentação, à rotina e à preservação da massa muscular.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Mais que um<br /><em>plano alimentar.</em></h2>
          <p className={styles.note} data-reveal>No BELA 360º, o plano alimentar é só uma parte do processo: você também recebe acompanhamento, suporte e estratégias pensadas para a vida real.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
