/** "2026-01-05" vira "5 de janeiro de 2026", sem escorregar um dia pelo fuso. */
export const dataPorExtenso = (iso: string) =>
  new Date(iso).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
