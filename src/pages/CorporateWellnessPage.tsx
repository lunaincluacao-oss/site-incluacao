import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Building2, Calendar, TrendingUp, Award } from "lucide-react";

const programs = [
  { icon: Building2, title: "Integração B2B Inclusiva", description: "Leve a IncluAção para seu escritório. Implantamos projetos de ginástica laboral acessível, palestras sobre neurodiversidade e ambiente de trabalho acolhedor." },
  { icon: Calendar, title: "Assinaturas para Colaboradores", description: "Dê à sua equipe Pessoal e PCD acesso com desconto ao nosso estúdio. Amplifique os benefícios do seu RH mostrando preocupação real com a inclusão." },
  { icon: TrendingUp, title: "Workshops de Capacitação", description: "Workshops para líderes e equipes sobre comunicação empática, redução de estresse e como estruturar acomodações razoáveis para colaboradores neurodivergentes." },
  { icon: Award, title: "Impacto Social Garantido", description: "Empresas parceiras podem financiar mensalidades sociais para PCDs de baixa renda em nossa academia, solidificando as métricas ESG (Environmental, Social, and Governance)." },
];

const stats = [
  { value: "48%", label: "das empresas não estão preparadas para a neurodiversidade" },
  { value: "2x", label: "mais retenção em empresas inclusivas" },
  { value: "65%", label: "dos PcDs relatam barreiras em exercícios comuns" },
  { value: "ESG", label: "Eleve seus indicadores de impacto social" },
];

const CorporateWellnessPage = () => (
  <Layout>
    <section className="bg-gradient-to-b from-rainbow-blue/10 via-secondary to-background py-20 md:py-32 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight mb-6">
          Bem-Estar Corporativo
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8">
          Invista no bem-estar da sua equipe. Colaboradores mais saudáveis e felizes constroem empresas mais fortes.
        </p>
        <Link to="/contact" className="inline-flex rainbow-gradient text-white px-8 py-4 rounded-full font-medium text-lg hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg">
          Solicitar Proposta →
        </Link>
      </div>
    </section>

    <section className="py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-4xl md:text-5xl font-bold rainbow-text mb-2">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="bg-secondary py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl italic text-foreground mb-12 text-center">Nossos Programas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programs.map((program) => (
            <div key={program.title} className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow duration-300">
              <program.icon className="w-10 h-10 text-rainbow-blue mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-3">{program.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{program.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 md:py-24 px-6 md:px-12 text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Pronto para começar?</h2>
        <p className="text-lg text-muted-foreground mb-8">Vamos criar um programa de bem-estar que se adapte à sua equipe, cultura e orçamento.</p>
        <Link to="/contact" className="inline-flex rainbow-gradient text-white px-8 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-all duration-300">
          Entre em Contato →
        </Link>
      </div>
    </section>
  </Layout>
);

export default CorporateWellnessPage;
