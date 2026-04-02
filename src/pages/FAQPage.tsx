import Layout from "@/components/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Quais deficiências vocês atendem?", a: "Nossa academia tem estrutura para pessoas com deficiência física (uso de cadeira de rodas, paralisia cerebral, amputações), deficiência visual e auditiva. Também temos especialidade no acompanhamento de neurodivergentes (Autismo, TDAH, Dislexia, Síndrome de Asperger)." },
  { q: "O serviço de fisioterapia ou psicologia está sempre incluso?", a: "Temos parcerias com fisioterapeutas, terapeutas de reabilitação e psicólogos. Esses serviços podem ser incluídos no seu pacote conforme a sua necessidade ou podem ser contratados avulsos." },
  { q: "Existe treinamento ou entrada permitida para familiares/cuidadores?", a: "Sim, familiares e cuidadores são extremamente bem-vindos e muitas vezes acompanham gratuitamente a prática de nossos alunos PCDs." },
  { q: "Como faço para agendar uma sessão avaliativa?", a: "Você pode agendar pelo nosso site. Na sua primeira visita, faremos uma avaliação completa das suas necessidades sensoriais e motoras." },
  { q: "Qual é a política de cancelamento ou remarcação?", a: "Entendemos as particularidades da nossa comunidade. Se houver alguma crise sensorial ou de mobilidade que impeça o treino, a remarcação é sempre flexível, sem taxas ocultas." },
  { q: "Os estúdios são adaptados?", a: "Totalmente. Nossos estúdios vão além da acessibilidade motora; controlamos acústica, paleta de cores e iluminação para quem tem sensibilidade sensorial." },
  { q: "Posso experimentar antes de assinar?", a: "Claro! Nosso 'Treino Avulso Adaptado' por R$ 70,00 foi criado exatamente para isso." },
  { q: "Vocês oferecem parcerias a nível corporativo?", a: "Sim! Trabalhamos com empresas que focam em inclusão e diversidade para estender os programas aos colaboradores neurodivergentes e PCDs deles. Veja mais na página 'Corporativo'." },
];

const FAQPage = () => {
  return (
    <Layout>
      <section className="bg-gradient-to-b from-rainbow-blue/10 via-secondary to-background py-20 md:py-32 px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight mb-4">Perguntas Frequentes</h1>
          <p className="text-lg text-muted-foreground mb-12">Tudo o que você precisa saber sobre praticar conosco.</p>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-white rounded-xl shadow-sm border-none px-6">
                <AccordionTrigger className="text-left font-medium text-foreground hover:rainbow-text transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </Layout>
  );
};

export default FAQPage;
