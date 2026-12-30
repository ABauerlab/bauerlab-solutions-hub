import Link from "next/link";
import CTASection from "@/components/CTASection";
import Layout from "@/components/Layout";
import Section from "@/components/Section";
import { blogPosts, type BlogPost as BlogPostType } from "@/lib/blog-posts";
import { dataPorExtenso } from "@/lib/datas";

const BlogPost = ({ post }: { post: BlogPostType }) => {
  const outros = blogPosts.filter((p) => p.slug !== post.slug).sort((a) => (a.category === post.category ? -1 : 1)).slice(0, 3);
  return (
    <Layout>
      <article className="container px-5 pb-16 pt-28 md:px-8 md:pb-24 md:pt-40">
        <div className="mx-auto max-w-[46rem]">
          <nav aria-label="Trilha" className="mb-6 text-sm text-muted-foreground"><Link href="/blog" className="hover:text-foreground">Blog</Link> / {post.category}</nav>
          <h1 className="titulo text-[clamp(2rem,4.6vw,3.6rem)]">{post.title}</h1>
          <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{post.description}</p>
          <p className="mt-6 border-b border-border pb-8 text-muted-foreground">Por BauerLab, <time dateTime={post.date}>{dataPorExtenso(post.date)}</time></p>
          <div className="mt-8 space-y-6 text-lg leading-[1.75]">{post.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </article>
      <Section className="bg-secondary">
        <h2 className="titulo-2">Continue lendo</h2>
        <ul className="mt-8 grid gap-x-10 gap-y-8 md:mt-12 md:grid-cols-3">
          {outros.map((p) => <li key={p.slug} className="border-t-2 border-foreground pt-4"><Link href={`/blog/${p.slug}`} className="titulo-3 underline-offset-4 hover:underline">{p.title}</Link></li>)}
        </ul>
      </Section>
      <CTASection title="Quer aplicar isso no seu negócio?" />
    </Layout>
  );
};

export default BlogPost;
