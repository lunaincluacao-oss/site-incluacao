import Layout from "@/components/Layout";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Layout>
      <section className="bg-gradient-to-b from-rainbow-blue/10 via-secondary to-background py-20 md:py-32 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight mb-6">Entre em Contato</h1>
            <p className="text-lg text-muted-foreground mb-10">
              Tem uma dúvida, quer ser parceiro ou apenas dizer olá? Adoraríamos ouvir de você.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-rainbow-blue mt-1" />
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p className="text-muted-foreground">contato@inclusao.com.br</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-rainbow-blue mt-1" />
                <div>
                  <p className="font-medium text-foreground">Telefone</p>
                  <p className="text-muted-foreground">(11) 99999-0187</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-rainbow-blue mt-1" />
                <div>
                  <p className="font-medium text-foreground">Escritório Principal</p>
                  <p className="text-muted-foreground">Rua Augusta, 200, Sala 10<br />São Paulo, SP</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-rainbow-blue mt-1" />
                <div>
                  <p className="font-medium text-foreground">Horário de Atendimento</p>
                  <p className="text-muted-foreground">Seg–Sex: 08:00 – 18:00</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 md:p-10">
            {submitted ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <p className="text-2xl font-semibold rainbow-text mb-2">Obrigado!</p>
                  <p className="text-muted-foreground">Retornaremos em até 24 horas.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-2xl font-semibold text-foreground mb-2">Envie-nos uma mensagem</h2>
                <input type="text" placeholder="Seu nome" required className="w-full border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-rainbow-blue focus:ring-2 focus:ring-rainbow-blue/20 transition-all" />
                <input type="email" placeholder="Endereço de email" required className="w-full border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-rainbow-blue focus:ring-2 focus:ring-rainbow-blue/20 transition-all" />
                <select className="w-full appearance-none border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-rainbow-blue focus:ring-2 focus:ring-rainbow-blue/20 text-muted-foreground">
                  <option>Consulta Geral</option>
                  <option>Dúvida sobre Assinatura</option>
                  <option>Bem-Estar Corporativo</option>
                  <option>Parceria</option>
                  <option>Imprensa e Mídia</option>
                </select>
                <textarea placeholder="Sua mensagem" rows={4} required className="w-full border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-rainbow-blue focus:ring-2 focus:ring-rainbow-blue/20 transition-all resize-none" />
                <button type="submit" className="w-full rainbow-gradient text-white rounded-full py-3 font-medium hover:opacity-90 transition-all duration-300">
                  Enviar Mensagem
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
