import Link from "next/link";
import CTASection from "@/components/CTASection";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { blogPosts } from "@/lib/blog-posts";
import { dataPorExtenso } from "@/lib/datas";

const Blog = () => (
  <Layout>
    <PageHero tag="Blog" title="O que aprendemos fazendo." description="Textos sobre sites, marca, audiovisual e tráfego pago, escritos a partir dos projetos que passam por aqui." />
    <section className="pb-20 md:pb-28">
      <div className="container px-5 md:px-8">
        <ul className="border-t border-border">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <article className="group relative grid gap-x-12 gap-y-3 border-b border-border py-7 md:grid-cols-[13rem_1fr] md:py-10">
                <p className="text-muted-foreground"><span className="font-semibold text-foreground">{post.category}</span><br className="hidden md:block" /><span className="md:hidden">, </span><time dateTime={post.date}>{dataPorExtenso(post.date)}</time></p>
                <div>
                  <h2 className="titulo max-w-[17.6em] text-2xl transition-colors group-hover:text-primary md:text-4xl"><Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">{post.title}</Link></h2>
                  <p className="texto mt-3 max-w-[62ch]">{post.description}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
    <CTASection title="Quer aplicar isso no seu negócio?" />
  </Layout>
);

export default Blog;
