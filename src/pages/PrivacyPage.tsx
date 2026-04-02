import Layout from "@/components/Layout";

const PrivacyPage = () => (
  <Layout>
    <section className="bg-gradient-to-b from-rainbow-blue/10 via-secondary to-background py-20 md:py-32 px-6 md:px-12">
      <div className="max-w-3xl mx-auto prose prose-gray">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">Política de Privacidade</h1>
        <p className="text-sm text-muted-foreground mb-8">Última atualização: 1 de março de 2026</p>

        <h2 className="text-xl font-semibold text-foreground mt-8 mb-3">Informações que Coletamos</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">Coletamos informações que você fornece diretamente, incluindo seu nome, endereço de email, telefone, informações de pagamento e informações de saúde que você optar por compartilhar com os profissionais. Também coletamos automaticamente dados de uso, como páginas visitadas, duração da sessão e informações do dispositivo.</p>

        <h2 className="text-xl font-semibold text-foreground mt-8 mb-3">Como Usamos Suas Informações</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">Suas informações nos ajudam a fornecer e melhorar nossos serviços, processar agendamentos e pagamentos, comunicar sobre sessões e promoções, personalizar sua experiência e garantir a segurança do estúdio. Nunca vendemos seus dados pessoais a terceiros.</p>

        <h2 className="text-xl font-semibold text-foreground mt-8 mb-3">Armazenamento & Segurança de Dados</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">Usamos criptografia e medidas de segurança padrão da indústria para proteger seus dados. As informações de pagamento são processadas através de processadores compatíveis com PCI e nunca são armazenadas em nossos servidores. As informações de saúde compartilhadas com os profissionais são mantidas em estrita confidencialidade.</p>

        <h2 className="text-xl font-semibold text-foreground mt-8 mb-3">Cookies & Rastreamento</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">Usamos cookies essenciais para manter sua sessão e preferências. Cookies analíticos nos ajudam a entender como nosso site é usado. Você pode gerenciar suas preferências de cookies através das configurações do seu navegador a qualquer momento.</p>

        <h2 className="text-xl font-semibold text-foreground mt-8 mb-3">Seus Direitos</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">Você tem o direito de acessar, corrigir ou excluir seus dados pessoais a qualquer momento. Você pode optar por não receber comunicações de marketing, mantendo emails transacionais sobre seus agendamentos e assinatura. Entre em contato pelo privacidade@inclusao.com.br para exercer qualquer um desses direitos.</p>

        <h2 className="text-xl font-semibold text-foreground mt-8 mb-3">Contato</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">Para questões relacionadas à privacidade, entre em contato com nosso Encarregado de Proteção de Dados pelo privacidade@inclusao.com.br ou escreva para Rua Augusta, 200, Sala 10, São Paulo, SP.</p>
      </div>
    </section>
  </Layout>
);

export default PrivacyPage;
