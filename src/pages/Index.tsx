import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import storyImage from "@/assets/story-section.jpg";
import studioImage from "@/assets/studio-exterior.jpg";

import logo from "@/assets/logo-inclusao.png";
import BrainCanvas from "@/components/BrainCanvas";

const Index = () => {
  const heroContent = (
    <section className="relative h-[calc(90vh-72px)] flex items-center justify-center overflow-hidden bg-gradient-to-b from-rainbow-blue/15 via-secondary to-background">
      <BrainCanvas />

      {/* Optional overlay gradient to ensure text readability if needed */}
      <div className="absolute inset-0 bg-secondary/5 pointer-events-none" />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img src={logo} alt="IncluAção" className="h-[140px] md:h-14 w-auto drop-shadow-xl z-10 animate-thrive-in" />
      </div>
    </section>
  );

  return (
    <Layout heroSlot={heroContent}>

      {/* Transforme + Descrição */}
      <section className="bg-gradient-to-b from-rainbow-blue/15 via-secondary to-background py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[4rem] md:text-[8rem] lg:text-[10rem] font-black text-foreground leading-[0.85] tracking-tighter uppercase mb-12">
            Inclusão na<br />Prática
          </h1>
          <div className="flex flex-col items-end text-right">
            <p className="text-lg md:text-xl text-foreground/80 max-w-md leading-relaxed mb-8">
              Experimente um ambiente totalmente adaptado para pessoas neurodivergentes e PCDs. Promovemos autonomia, saúde e qualidade de vida.
            </p>
            <Link
              to="/practitioners"
              className="text-sm font-medium text-foreground tracking-wide hover:underline transition-all duration-200"
            >
              COMECE SUA JORNADA →
            </Link>
          </div>
        </div>
      </section>

      {/* Nossa História — layout editorial assimétrico */}
      <section className="py-20 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8 md:gap-6 items-start">
          <div className="md:col-span-3">
            <img
              src={storyImage}
              alt="Comunidade diversa em prática de movimento consciente"
              className="w-full aspect-[3/4] object-cover rounded-sm shadow-lg brightness-[0.7]"
              loading="lazy"
              width={600}
              height={800}
            />
          </div>
          <div className="md:col-span-9 flex flex-col items-end text-right">
            <h2 className="font-serif text-[5rem] md:text-[8rem] lg:text-[10rem] italic text-foreground leading-[0.8] -mt-2 md:-mt-4 mb-8">
              Nosso Propósito
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-md leading-relaxed mb-4">
              Nascemos para erradicar a exclusão na prática de atividades físicas, criando um espaço seguro que respeita os limites e singularidades de cada corpo e mente.
            </p>
            <Link
              to="/new-members"
              className="text-sm font-medium text-foreground tracking-wide hover:underline transition-all duration-200"
            >
              LEIA NOSSA HISTÓRIA →
            </Link>
          </div>
        </div>
      </section>

      {/* Estúdios — imagem de fundo em tela cheia */}
      <section className="relative min-h-[70vh] flex flex-col justify-end overflow-hidden">
        <img
          src={studioImage}
          alt="Exterior do estúdio de bem-estar moderno com acabamentos em madeira natural"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-foreground/30" />
        <div className="relative z-10 px-6 md:px-12 pb-10 md:pb-16 max-w-7xl w-full">
          <p className="font-serif text-4xl md:text-6xl italic text-white leading-[0.9] mb-2">
            Ambiente
          </p>
          <p className="text-lg md:text-2xl text-white/80 font-light mb-6">
            Acolhedor e estruturado
          </p>
          <Link
            to="/studios"
            className="text-sm font-medium text-white/90 tracking-wide hover:underline transition-all duration-200"
          >
            CONHEÇA NOSSOS ESTÚDIOS →
          </Link>
        </div>
      </section>

    </Layout>
  );
};

export default Index;
