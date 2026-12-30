# BauerLab: bauerlab-solutions-hub

Site institucional da BauerLab (bauerlab.com.br). Next.js com exportação estática, TypeScript e Tailwind CSS.

## Comandos

```sh
npm install
npm run dev       # abre em http://localhost:3000
npm run build     # gera o site na pasta out/
npm run sincronizar  # traz as últimas telas fotografadas pelo robô
npm run vitrine   # fotografa de novo os sites do portfólio
```

## Publicar na Hostinger

1. Rode `npm run sincronizar` e depois `npm run build`.
2. Suba o **conteúdo** da pasta `out/` para a `public_html` do bauerlab.com.br, incluindo o arquivo oculto `.htaccess`.

## Como o portfólio se atualiza sozinho

Você continua subindo cada site do jeito de sempre. Um robô no GitHub (`.github/workflows/vitrine.yml`) faz o resto:

1. A cada 6 horas ele abre todos os sites da lista e compara com a última foto.
2. Se algum mudou, tira fotos novas (computador, celular e página inteira) e guarda na branch `vitrine`.
3. Quem abre o bauerlab.com.br já vê as imagens novas. Não é preciso subir o site da BauerLab de novo.

Se um site falhar 3 vezes seguidas, o link para ele some até voltar ao ar. A última foto boa continua no lugar.

**Atualizar na hora:** no GitHub, abra Actions, escolha "Vitrine de projetos" e clique em "Run workflow".

O robô atualiza **imagens e links**. Textos do projeto e projetos novos dependem do passo abaixo.

## Adicionar um projeto

1. Copie um bloco de `src/data/portfolio.json` e troque os dados. `categoria` pode ser `site`, `loja`, `sistema` ou `produto`. `destaque` coloca o projeto na abertura da home, na ordem do número.
2. Rode `npm run vitrine -- slug-do-projeto`.
3. Rode `npm run build` e publique.

A página do projeto, o filtro, o mapa do site e o `llms.txt` saem prontos.

Se a primeira tela do site for um vídeo e sair preta, use `"rolar": { "desktop": 900, "mobile": 800 }` para fotografar mais abaixo.

## Onde fica cada coisa

| O que | Arquivo |
| --- | --- |
| Projetos | `src/data/portfolio.json` |
| Resultados de tráfego | `src/lib/campanhas.ts` |
| Páginas de serviço | `src/lib/paginas-servico.ts` |
| Perguntas da home | `src/lib/faq-home.ts` |
| Artigos do blog | `src/lib/blog-posts.ts` |
| Endereço, telefone e CNPJ | `src/lib/site.ts` |
| Cores e tipografia | `app/globals.css` |
