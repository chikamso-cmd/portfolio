import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, loadEnv, type Plugin } from "vite";

const CASE_STUDY_META = [
  {
    slug: "axiomvault",
    title: "AxiomVault LLC Case Study | Nwafor God'spower Chikamso",
    description:
      "A financial monitoring interface for fraud signals, compliance analytics, and audit workflows.",
  },
  {
    slug: "savecircle",
    title: "SaveCircle Case Study | Nwafor God'spower Chikamso",
    description:
      "A collections and payout product for Ajo and Esusu groups, cooperatives, and businesses in Nigeria.",
  },
  {
    slug: "yamlfoods",
    title: "Yamlfoods Case Study | Nwafor God'spower Chikamso",
    description:
      "A responsive storefront case study covering persistent cart, coupon, and checkout workflows.",
  },
];

const caseStudyMetadataPlugin = (): Plugin => ({
  name: "case-study-metadata",
  apply: "build",
  generateBundle(_options, bundle) {
    const indexHtml = bundle["index.html"];
    if (
      !indexHtml ||
      indexHtml.type !== "asset" ||
      typeof indexHtml.source !== "string"
    )
      return;

    for (const page of CASE_STUDY_META) {
      const url = `https://nwaforgodspower.netlify.app/work/${page.slug}`;
      let html = indexHtml.source.replace(
        /<title>[\s\S]*?<\/title>/,
        `<title>${page.title}</title>`,
      );
      html = html.replace(
        /(<meta\s+name="description"\s+content=")[^"]*(")/,
        `$1${page.description}$2`,
      );
      html = html.replace(
        /(<link rel="canonical" href=")[^"]*(")/,
        `$1${url}$2`,
      );
      html = html.replace(
        /(<meta property="og:title" content=")[^"]*(")/,
        `$1${page.title}$2`,
      );
      html = html.replace(
        /(<meta property="og:description" content=")[^"]*(")/,
        `$1${page.description}$2`,
      );
      html = html.replace(
        /(<meta property="og:url" content=")[^"]*(")/,
        `$1${url}$2`,
      );
      html = html.replace(
        /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/,
        `$1${page.title}$2`,
      );
      html = html.replace(
        /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/,
        `$1${page.description}$2`,
      );
      this.emitFile({
        type: "asset",
        fileName: `work/${page.slug}/index.html`,
        source: html,
      });
    }
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  return {
    plugins: [react(), tailwindcss(), caseStudyMetadataPlugin()],
    define: {
      "process.env.GEMINI_API_KEY": JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "."),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== "true",
    },
  };
});
