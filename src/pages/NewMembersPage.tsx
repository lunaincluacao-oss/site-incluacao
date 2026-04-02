import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import heroImage from "@/assets/new-members-hero.jpg";
import communityImage from "@/assets/community-class.jpg";
import studioInterior from "@/assets/studio-interior.jpg";
import pricingYoga from "@/assets/pricing-yoga.jpg";

const NewMembersPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-screen flex items-end">
        <img src={heroImage} alt="Pessoa alegre com braços erguidos em aula de bem-estar" className="absolute inset-0 w-full h-full object-cover" width={1200} height={1600} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-rainbow-blue/10" />
        <div className="relative z-10 px-6 md:px-12 pb-16 md:pb-24 max-w-4xl space-y-4">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-wider text-white leading-none">
            Novos Membros
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-xl">
            Sua jornada de bem-estar adaptado começa aqui. Nossa equipe especializada está pronta para acolher você.
          </p>
          <Link to="#story" className="inline-flex text-white font-medium hover:underline text-sm uppercase tracking-widest">
            Saiba mais <span className="ml-2">→</span>
          </Link>
        </div>
      </section>

      {/* Nossa História */}
      <section id="story" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <img src={communityImage} alt="Comunidade em prática de movimento consciente" className="w-full h-[28rem] object-cover rounded-xl shadow-lg" loading="lazy" width={1200} height={800} />
          <div className="space-y-6">
            <h2 className="font-serif text-5xl md:text-7xl italic text-foreground">Como Funcionamos</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              O seu primeiro contato é com nossos recepcionistas (muitos também neurodivergentes), que estão aqui para acolher você. Após o check-in, avaliamos suas necessidades exclusivas para oferecer equipamentos adaptados, fisioterapeutas, pedagogos do movimento e psicólogos que transformarão sua prática física em uma verdadeira conquista diária.
            </p>
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl italic text-foreground mb-12 text-center">Descubra mais sobre nós</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Conheça nossos profissionais", img: communityImage, link: "/practitioners" },
              { title: "Descubra nossos estúdios", img: studioInterior, link: "/studios" },
              { title: "Veja opções de preços", img: pricingYoga, link: "/pricing" },
            ].map((card) => (
              <Link
                key={card.title}
                to={card.link}
                className="relative group overflow-hidden h-96"
              >
                <img src={card.img} alt={card.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/50 transition-colors flex items-center justify-center">
                  <h3 className="text-white text-lg font-bold uppercase tracking-widest text-center px-6">{card.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NewMembersPage;
