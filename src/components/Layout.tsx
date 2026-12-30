import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Movimento from "./Movimento";
import WhatsAppButton from "./WhatsAppButton";

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-screen flex-col">
    <a href="#conteudo" className="botao-cheio fixed left-4 top-3 z-[60] -translate-y-24 focus:translate-y-0">Pular para o conteúdo</a>
    <Header />
    <main id="conteudo" className="flex-1">{children}</main>
    <Footer />
    <WhatsAppButton />
    <Movimento />
  </div>
);

export default Layout;
