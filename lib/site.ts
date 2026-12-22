export const site = {
  name: "Isabela Lima",
  profession: "Nutricionista",
  title: "Isabela Lima | Nutricionista em Belém e online",
  // TODO: confirmar o número exato de WhatsApp com a profissional. O link da
  // bio do Instagram (@nutri.isabelalimac) é o linktr.ee abaixo; ele não foi
  // possível abrir para extrair o número, então todos os CTAs apontam para
  // o link da bio.
  phone: "",
  displayPhone: "",
  contactUrl: "https://linktr.ee/nutri.isabelalima",
  instagram: "https://www.instagram.com/nutri.isabelalimac/",
  instagramHandle: "@nutri.isabelalimac",
  description:
    "Isabela Lima, nutricionista em Belém (PA) e online (CRN7 13539). Acompanhamento com foco em emagrecimento, definição corporal e canetas emagrecedoras, no BELA 360º.",
};

export function bookingLink(_kind?: "presencial" | "online" | "geral") {
  // Sem número confirmado, o agendamento passa pelo link da bio.
  return site.contactUrl;
}
