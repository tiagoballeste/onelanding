import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import BrochureSection from "./components/BrochureSection";
import CoverageGrid from "./components/CoverageGrid";
import PartnerSection from "./components/PartnerSection";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const delay = e.target.dataset.delay;
            if (delay) {
              setTimeout(() => e.target.classList.add("is-in"), Number(delay) * 80);
            } else {
              e.target.classList.add("is-in");
            }
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollToPartner = () =>
    document.getElementById("parceiros")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      <Header onCtaClick={scrollToPartner} />
      <main>
        <Hero onCtaClick={scrollToPartner} />
        <Marquee />
        <BrochureSection
          id="produto"
          eyebrow="Para você"
          index="01 / Produto"
          lines={["O que é", "*Seguro fiança."]}
          body={[
            "Precisa alugar um imóvel mas não consegue, seja por ausência de um <strong>fiador</strong> ou por não possuir <strong>cheque caução</strong>? A ONE oferece a garantia que você precisa para fechar o contrato — em uma análise digital, sem papelada.",
            "O Seguro Fiança é uma modalidade de garantia de pagamento ao dono do imóvel: caso você não consiga pagar o aluguel, por inadimplência ou outros motivos, a ONE Security* Fiança Locatícia cobre o valor.",
            "Disponível para imóveis <strong>residenciais, comerciais e industriais</strong>.",
          ]}
        />
        <BrochureSection
          id="como-funciona"
          eyebrow="Mecanismo"
          index="02 / Como funciona"
          lines={["Aprovação", "*em minutos."]}
          alt
          body={[
            "Você preenche o valor do aluguel e seus dados básicos. Nossa engine de análise consulta crédito, score e histórico em tempo real — e devolve uma cotação em poucos minutos.",
            "Com o seguro contratado, o locatário fica tranquilo quanto ao pagamento, e a ONE Security* Fiança Locatícia cobre o locador em caso de inadimplência.",
            "Inclua no contrato <strong>condomínio, IPTU, pintura</strong> interna e externa e <strong>multas contratuais</strong> como coberturas adicionais.",
          ]}
        />
        <CoverageGrid />
        <BrochureSection
          id="vantagens"
          eyebrow="Vantagens"
          index="03 / Para você"
          lines={["Sem fiador.", "Sem caução.", "*Sem atrito."]}
          alt
          body={[
            "Evita o constrangimento de buscar um fiador. Mais agilidade na aprovação. Evita o desembolso imediato do caução — depósito equivalente a três vezes o valor mensal do aluguel.",
            "Descontos progressivos a cada renovação. Em situações exclusivas, entregamos coberturas extras: descontos em transportadoras para sua mudança e <strong>assistência 24h</strong> no imóvel.",
            "Ter um fiador para sua locação nunca foi tão fácil e rápido. Venha para a ONE.",
          ]}
        />
        <PartnerSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
