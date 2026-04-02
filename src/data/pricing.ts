export interface PricingItem {
  id: number;
  name: string;
  price: string;
  period?: string;
  gradient: string;
}

export const packages: PricingItem[] = [
  { id: 1, name: "TREINO AVULSO ADAPTADO", price: "R$ 70,00", gradient: "from-rainbow-blue/20 to-rainbow-violet/20" },
  { id: 2, name: "PACOTE DE 4 SESSÕES", price: "R$ 240,00", gradient: "from-rainbow-green/20 to-rainbow-blue/20" },
  { id: 3, name: "8 SESSÕES + 1 SESSÃO TERAPIA", price: "R$ 490,00", gradient: "from-rainbow-yellow/20 to-rainbow-orange/20" },
  { id: 4, name: "PACOTE INCLUAÇÃO - DIRETO", price: "R$ 800,00", gradient: "from-rainbow-violet/20 to-rainbow-blue/20" },
];

export const memberships: PricingItem[] = [
  { id: 1, name: "MENSALIDADE BÁSICA", price: "R$ 150,00", period: "/mês", gradient: "from-rainbow-red/20 to-rainbow-orange/20" },
  { id: 2, name: "MENSALIDADE COM SUPORTE", price: "R$ 380,00", period: "/mês", gradient: "from-rainbow-green/20 to-rainbow-yellow/20" },
  { id: 3, name: "ILIMITADO (ACESSO TOTAL)", price: "R$ 550,00", period: "/mês", gradient: "from-rainbow-blue/20 to-rainbow-violet/20" },
];

export const giftCards: PricingItem[] = [
  { id: 1, name: "VALE TERAPIA / TREINO", price: "R$ 50 – R$ 1.000", gradient: "from-rainbow-yellow/15 to-rainbow-green/15" },
];

