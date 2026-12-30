export const SITE_URL = "https://bauerlab.com.br";
export const SITE_NAME = "BauerLab";

export const BUSINESS = {
  legalName: "BauerLab",
  cnpj: "58.481.181/0001-03",
  address: {
    street: "R. Rio de Janeiro, 462, Centro, Sala 2217",
    city: "Belo Horizonte",
    state: "MG",
    zip: "30160-041",
    country: "BR",
  },
  email: "contato.bauerlab@gmail.com",
  whatsapp: "5531998021169",
  instagram: "https://www.instagram.com/abauerlab",
};

/** Endereço final de cada rota. A Hostinger serve pastas, então a barra no fim evita redirecionamento. */
export const urlAbsoluta = (caminho: string) => `${SITE_URL}${caminho === "/" ? "" : caminho.replace(/\/$/, "")}/`;
