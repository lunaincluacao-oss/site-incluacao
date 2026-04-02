export interface Studio {
  id: number;
  slug: string;
  name: string;
  address: string;
  hours: string;
  status: string;
  imageDesc: string;
  phone: string;
  email: string;
  description: string;
  amenities: string[];
  classes: { name: string; time: string; practitioner: string }[];
  lat: number;
  lng: number;
}

export const studio: Studio = {
  id: 1,
  slug: "centro",
  name: "Estúdio Matriz Inclusiva",
  address: "Rua Augusta, 200, Térreo",
  hours: "06:00 – 21:00",
  status: "Aberto agora",
  imageDesc: "Estúdio amplo com iluminação controlada e rampas de acesso por todo o caminho",
  phone: "(11) 99999-0101",
  email: "contato@incluacao.com.br",
  description: "Nosso estúdio principal garante 100% de acessibilidade. Equipado com aparelhos adaptados biomecanicamente, iluminação suave sem cintilação, pisos táteis e acústica tratada para evitar sobrecarga sensorial.",
  amenities: ["Acesso total por rampas e elevadores", "Iluminação com ajuste sensorial", "Vestiários PCD e Familiares", "Aparelhos adaptativos guiados", "Placas em Braille"],
  classes: [
    { name: "Treinamento Funcional PCD", time: "08:00 AM", practitioner: "Carlos Silva" },
    { name: "Sessão de Terapia Motora", time: "10:00 AM", practitioner: "Ana Costa" },
    { name: "Natação e Hidro Inclusiva", time: "04:30 PM", practitioner: "Marcos Telles" },
  ],
  lat: -23.5505,
  lng: -46.6333,
};

export const studios = [studio];

