import Layout from "@/components/Layout";
import { Heart, Globe, Accessibility, Users } from "lucide-react";

const commitments = [
  { icon: Heart, title: "Nossa Missão", description: "Incluir e acolher pessoas neurodivergentes e portadoras de deficiência física, mas também desenvolvendo sua autonomia durante os treinos, promovendo saúde, inclusão e qualidade de vida." },
  { icon: Globe, title: "Nossa Visão", description: "Tornar-se referência na prática de atividade física inclusiva, oferecendo um ambiente acolhedor e adaptado, transformando uma sociedade mais justa e ativa." },
  { icon: Accessibility, title: "Acessibilidade", description: "Nossos estúdios são totalmente acessíveis para cadeirantes. Oferecemos opções adaptadas também para deficiência auditiva, motora e sensibilidade ao espectro autista." },
  { icon: Users, title: "Nossos Valores", description: "Inclusão, acessibilidade, respeito, visibilidade, igualdade, empatia, profissionalismo e impacto social em todas as nossas frentes." },
];

const DiversityPage = () => (
  <Layout>
    <section className="bg-gradient-to-b from-rainbow-blue/10 via-secondary to-background py-20 md:py-32 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight mb-6">
          Nossa Causa
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
          Nossa academia é adaptada para pessoas neurodivergentes e PCDs. Buscamos resolver a exclusão social promovendo saúde e empregabilidade às margens da sociedade.
        </p>
      </div>
    </section>

    <section className="py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {commitments.map((item) => (
          <div key={item.title} className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow duration-300">
            <item.icon className="w-10 h-10 text-rainbow-blue mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="bg-secondary py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-serif text-4xl md:text-5xl italic text-foreground mb-6">Transformando o Cotidiano</h2>
        <p className="text-lg text-muted-foreground leading-relaxed mb-4">
          A inclusão para grupos à margem da sociedade em atividades cotidianas reflete o nosso diferencial competitivo primário. Aqui você não é moldado, nós nos moldamos as suas limitações e necessidades.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Se você alguma vez se sentir mal recebido em nossos espaços, queremos saber. Entre em contato com nossa coordenação em contato@incluacao.com.br. Sua experiência importa para nós.
        </p>
      </div>
    </section>
  </Layout>
);

export default DiversityPage;
