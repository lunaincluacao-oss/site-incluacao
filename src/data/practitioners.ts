export interface Practitioner {
  id: number;
  name: string;
  slug: string;
  style: string;
  specialty: string;
  imageDesc: string;
  bio1?: string;
  bio2?: string;
  additionalNote?: string;
}

export const practitioners: Practitioner[] = [
  { id: 1, name: "Carlos Silva", slug: "carlos-silva", style: "Acessível e paciente", specialty: "Educação Física Adaptada", imageDesc: "Professor de educação física em cadeira de rodas prestando assistência em aparelho modificado", bio1: "Carlos é licenciado em Educação Física com pós-graduação em fisiologia do exercício adaptado para diversas deficiências físicas e cognitivas. Com muita empatia, ele desenvolve programas de musculação e treinamento funcional totalmente voltados para as limitações específicas de cada indivíduo, quebrando o mito de que PCDs não podem prosperar na saúde e hipertrofia.", bio2: "Vivenciando ele mesmo barreiras sociais, Carlos fundou metodologias focadas em autonomia. Ele acredita no progresso e adaptação. Além de instruir, ele é o coordenador da nossa integração em exercícios de força.", additionalNote: "Tutor principal nas turmas de adaptação e treinamento resistivo" },
  { id: 2, name: "Ana Costa", slug: "ana-costa", style: "Atenta e Multidisciplinar", specialty: "Fisioterapia Motora e Neurológica", imageDesc: "Fisioterapeuta acompanhando exercício com bola suíça adaptada" },
  { id: 3, name: "Marcos Telles", slug: "marcos-telles", style: "Estratégico", specialty: "Psicólogo do Esporte e Terapeuta ABA", imageDesc: "Psicólogo do esporte auxiliando pessoa neurodivergente a interagir com ambientes sensoriais de ritmo" },
];
