import { useNavigate } from "react-router-dom";
import { ArrowRight, HelpCircle, Sparkles, Gauge, TrendingUp } from "lucide-react";

import { useResponsive } from "@/hooks/useResponsive";
import Footer from "@/components/Footer";
import "./Landing.css";

const STEPS = [
  {
    Icon: HelpCircle,
    title: "10 perguntas rápidas",
    desc: "Sobre publicações, estratégia, identidade visual e conversão.",
  },
  {
    Icon: Gauge,
    title: "Resultado imediato",
    desc: "Receba uma pontuação de 0 a 100 com uma análise detalhada de cada pilar da sua presença digital.",
  },
  {
    Icon: TrendingUp,
    title: "Plano de crescimento",
    desc: "Descubra os pontos fortes da sua empresa, as oportunidades de melhoria e receba recomendações personalizadas.",
  },
];

export default function Landing() {
  const navigate = useNavigate();
  const { isDesktop } = useResponsive();

  const startQuiz = () => navigate("/diagnostico");

  const HeroContent = (
    <>
      <span className="landing__badge ps-anim-in">
        <Sparkles size={12} strokeWidth={2.5} color="var(--c-brand-tertiary)" />
        Diagnóstico digital premium
      </span>
      <h1
        className={`landing__title ps-anim-in ps-delay-1 ${isDesktop ? "landing__title--desktop" : ""}`}
        data-testid="landing-title"
      >
        Descubra o potencial da sua presença digital em apenas 2 minutos.
      </h1>
      <p
        className={`landing__subtitle ps-anim-in ps-delay-2 ${isDesktop ? "landing__subtitle--desktop" : ""}`}
      >
        Descubra como está a presença digital da sua empresa e receba um plano
        de ação personalizado para fortalecer a sua marca, atrair mais clientes
        e impulsionar o crescimento do seu negócio.
      </p>

      {isDesktop && (
        <div className="landing__cta-wrap ps-anim-in ps-delay-3">
          <button
            type="button"
            className="landing__cta"
            onClick={startQuiz}
            data-testid="landing-start-button-desktop"
          >
            Começar Diagnóstico Gratuito
            <ArrowRight size={18} />
          </button>
          <span className="landing__cta-hint">Gratuito. Cerca de 2 minutos.</span>
        </div>
      )}
    </>
  );

  const StepsBlock = (
    <>
      <p className="landing__eyebrow ps-anim-in ps-delay-3">COMO FUNCIONA</p>
      {STEPS.map(({ Icon, title, desc }, i) => (
        <div key={title} className={`step ps-anim-in ps-delay-${Math.min(i + 3, 5)}`}>
          <div className="step__icon">
            <Icon size={20} strokeWidth={2} />
          </div>
          <div style={{ flex: 1 }}>
            <p className="step__title">{title}</p>
            <p className="step__desc">{desc}</p>
          </div>
        </div>
      ))}
      <div className="landing__trust">
        <div className="landing__trust-item">
          <span className="landing__trust-num">10</span>
          <span className="landing__trust-label">perguntas</span>
        </div>
        <div className="landing__trust-divider" />
        <div className="landing__trust-item">
          <span className="landing__trust-num">5</span>
          <span className="landing__trust-label">pilares</span>
        </div>
        <div className="landing__trust-divider" />
        <div className="landing__trust-item">
          <span className="landing__trust-num">~2min</span>
          <span className="landing__trust-label">duração</span>
        </div>
      </div>
    </>
  );

  return (
    <main className="landing" data-testid="landing-screen">
      {isDesktop ? (
        <section className="landing__desktop">
          <div className="landing__hero">
            <div className="landing__hero-inner">{HeroContent}</div>
          </div>
          <aside className="landing__right">
            {StepsBlock}
            <Footer />
          </aside>
        </section>
      ) : (
        <>
          <section className="landing__mobile-hero">
            <div className="landing__mobile-hero-inner">{HeroContent}</div>
          </section>
          <section className="landing__body">
            {StepsBlock}
            <Footer />
          </section>
          <div className="landing__sticky-cta">
            <button
              type="button"
              className="landing__cta"
              onClick={startQuiz}
              data-testid="landing-start-button"
            >
              Começar Diagnóstico Gratuito
              <ArrowRight size={18} />
            </button>
            <p className="landing__sticky-hint">Gratuito. Cerca de 2 minutos.</p>
          </div>
        </>
      )}
    </main>
  );
}
