"use client";

import { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { getEmail, getWhatsAppUrl } from "@/lib/contact";
import { servicos } from "@/lib/servicos";
import { BUSINESS } from "@/lib/site";

const opcoesServico = [...servicos.map((s) => s.nome), "Mais de um", "Ainda não sei"];
const orcamentos = ["Até R$ 2.000", "De R$ 2.000 a R$ 5.000", "De R$ 5.000 a R$ 15.000", "Acima de R$ 15.000", "Prefiro conversar antes"];
const prazos = ["Urgente, até 2 semanas", "Até 1 mês", "De 1 a 3 meses", "Sem pressa, estou planejando"];

const campo = "mt-2 w-full rounded-lg border border-input bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

const Contato = () => {
  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const v = (nome: string) => String(dados.get(nome) ?? "").trim();
    const detalhes = [["Serviço", v("servico")], ["Orçamento", v("orcamento")], ["Prazo", v("prazo")], ["E-mail", v("email")]]
      .filter(([, valor]) => valor)
      .map(([nome, valor]) => `${nome}: ${valor}`)
      .join("\n");
    const mensagem = `Olá, sou ${v("nome")}${v("empresa") ? `, da empresa ${v("empresa")}` : ""}.\n${detalhes}\n\n${v("mensagem")}`;
    window.open(getWhatsAppUrl(mensagem), "_blank", "noopener");
  };

  return (
    <Layout>
      <PageHero tag="Contato" title="Conte o que você precisa." description="Preencha o essencial e a mensagem abre pronta no seu WhatsApp. Você confere e envia." />
      <section className="pb-20 md:pb-28">
        <div className="container grid gap-14 px-5 md:px-8 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <form onSubmit={enviar} className="grid gap-5 sm:grid-cols-2">
            <label className="font-medium">Seu nome<input name="nome" required autoComplete="name" className={campo} /></label>
            <label className="font-medium">Empresa <span className="font-normal text-muted-foreground">(opcional)</span><input name="empresa" autoComplete="organization" className={campo} /></label>
            <label className="font-medium">Serviço<select name="servico" required defaultValue="" className={campo}><option value="" disabled>Escolha uma opção</option>{opcoesServico.map((o) => <option key={o}>{o}</option>)}</select></label>
            <label className="font-medium">E-mail <span className="font-normal text-muted-foreground">(opcional)</span><input name="email" type="email" autoComplete="email" className={campo} /></label>
            <label className="font-medium">Orçamento <span className="font-normal text-muted-foreground">(opcional)</span><select name="orcamento" className={campo}><option value="">Prefiro não informar agora</option>{orcamentos.map((o) => <option key={o}>{o}</option>)}</select></label>
            <label className="font-medium">Prazo <span className="font-normal text-muted-foreground">(opcional)</span><select name="prazo" className={campo}><option value="">Sem prazo definido</option>{prazos.map((o) => <option key={o}>{o}</option>)}</select></label>
            <label className="font-medium sm:col-span-2">Como podemos ajudar?<textarea name="mensagem" required rows={6} placeholder="O que a empresa faz e o que você quer resolver." className={campo} /></label>
            <div className="sm:col-span-2"><button type="submit" className="botao-cheio w-full py-4 text-lg sm:w-auto">Abrir no WhatsApp <ArrowUpRight size={20} aria-hidden /></button></div>
          </form>

          <div className="space-y-9">
            <div><h2 className="titulo-3">Prefere ir direto?</h2><a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="link mt-3 text-lg">(31) 99802-1169 no WhatsApp</a></div>
            <div><h2 className="titulo-3">E-mail</h2><a href={`mailto:${getEmail()}`} className="link mt-3 break-all">{getEmail()}</a></div>
            <div>
              <h2 className="titulo-3">Endereço</h2>
              <address className="mt-3 not-italic leading-relaxed text-muted-foreground">{BUSINESS.address.street}<br />{BUSINESS.address.city}, {BUSINESS.address.state}, {BUSINESS.address.zip}</address>
              <a href="https://www.google.com/maps/search/?api=1&query=Rua+Rio+de+Janeiro+462+Centro+Belo+Horizonte" target="_blank" rel="noopener noreferrer" className="link mt-3">Abrir no mapa <ArrowUpRight size={16} aria-hidden /></a>
            </div>
            <div><h2 className="titulo-3">Diagnóstico gratuito</h2><p className="mt-3 leading-relaxed text-muted-foreground">Se você não sabe por onde começar, analisamos sua presença digital e sua marca e apontamos o que ajustar primeiro, sem compromisso.</p></div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contato;
