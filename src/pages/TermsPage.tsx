import Layout from "@/components/Layout";

const TermsPage = () => (
  <Layout>
    <section className="bg-gradient-to-b from-rainbow-blue/10 via-secondary to-background py-20 md:py-32 px-6 md:px-12">
      <div className="max-w-3xl mx-auto prose prose-gray">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">Termos e Condições</h1>
        <p className="text-sm text-muted-foreground mb-8">Última atualização: 1 de março de 2026</p>

        <h2 className="text-xl font-semibold text-foreground mt-8 mb-3">1. Assinaturas & Pacotes</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">Todas as assinaturas são cobradas mensalmente na data da compra. Os pacotes são válidos por 12 meses a partir da data de compra, salvo indicação em contrário. As assinaturas são renovadas automaticamente a menos que sejam canceladas com pelo menos 7 dias de antecedência do próximo ciclo de cobrança.</p>

        <h2 className="text-xl font-semibold text-foreground mt-8 mb-3">2. Cancelamento & Reembolso</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">Cancelamentos de sessões requerem pelo menos 12 horas de antecedência. Cancelamentos tardios e faltas serão cobrados o valor integral da sessão. O cancelamento da assinatura entra em vigor ao final do período de cobrança atual. Sessões não utilizadas de pacotes não são reembolsáveis, mas são transferíveis para outra pessoa.</p>

        <h2 className="text-xl font-semibold text-foreground mt-8 mb-3">3. Conduta no Estúdio</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">Pedimos que todos os membros cheguem pelo menos 5 minutos antes de sua sessão. Sapatos devem ser removidos nos espaços de prática. Fotografia e gravação não são permitidas durante as sessões sem consentimento prévio. Reservamos o direito de recusar serviço a qualquer pessoa que perturbe a experiência dos outros.</p>

        <h2 className="text-xl font-semibold text-foreground mt-8 mb-3">4. Saúde & Segurança</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">A participação em qualquer sessão é por sua conta e risco. Recomendamos consultar um profissional de saúde antes de iniciar qualquer nova prática física. Informe seu profissional sobre lesões, condições médicas ou gravidez antes da sessão.</p>

        <h2 className="text-xl font-semibold text-foreground mt-8 mb-3">5. Responsabilidade</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">A IncluAção não se responsabiliza por lesões pessoais, perdas ou danos a bens pessoais que possam ocorrer nas dependências do estúdio. Ao entrar em nossos estúdios, você assume todos os riscos associados à participação em atividades de bem-estar.</p>

        <h2 className="text-xl font-semibold text-foreground mt-8 mb-3">6. Cartões Presente</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">Os cartões presente não são reembolsáveis e não possuem data de validade. Podem ser utilizados para qualquer pacote, assinatura ou compra em nosso estúdio.</p>

        <h2 className="text-xl font-semibold text-foreground mt-8 mb-3">7. Alterações nos Termos</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">Reservamos o direito de atualizar estes termos a qualquer momento. Os membros serão notificados sobre alterações significativas por email. O uso contínuo de nossos serviços após as alterações constitui aceitação dos termos atualizados.</p>
      </div>
    </section>
  </Layout>
);

export default TermsPage;
