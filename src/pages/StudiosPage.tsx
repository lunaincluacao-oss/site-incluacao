import Layout from "@/components/Layout";
import { studio } from "@/data/studios";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const StudiosPage = () => {
  const mapSrc = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2689.5!2d${studio.lng}!3d${studio.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${studio.lat}S+${Math.abs(studio.lng)}W!5e0!3m2!1spt-BR!2sbr!4v1`;

  return (
    <Layout>
      <section className="relative w-full h-[calc(100vh-72px)] min-h-[500px]">
        <iframe
          src={mapSrc}
          className="absolute inset-0 w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Localização do estúdio"
        />

        <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-6 md:p-8 max-w-sm w-[calc(100%-3rem)] md:w-auto">
          <h1 className="text-xl md:text-2xl font-bold text-foreground mb-1">{studio.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-sm text-muted-foreground">{studio.status}</span>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-rainbow-blue mt-0.5 shrink-0" />
              <span className="text-foreground">{studio.address}<br />São Paulo, SP</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-rainbow-blue mt-0.5 shrink-0" />
              <span className="text-foreground">{studio.hours}</span>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-rainbow-blue mt-0.5 shrink-0" />
              <span className="text-foreground">{studio.phone}</span>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-rainbow-blue mt-0.5 shrink-0" />
              <span className="text-foreground">{studio.email}</span>
            </div>
          </div>

          <Link
            to="/practitioners"
            className="block w-full rainbow-gradient text-white rounded-full py-3 text-center font-medium hover:opacity-90 transition-all duration-300 mt-5 text-sm"
          >
            Agendar Sessão →
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default StudiosPage;
