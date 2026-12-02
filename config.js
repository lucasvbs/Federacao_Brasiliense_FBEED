/* =========================================================
   CONFIGURAÇÃO DO SITE DA FBEED
   Edite só este arquivo para atualizar contatos, diretoria,
   documentos, fotos e vídeos. Campos vazios ("") ficam ocultos.
   ========================================================= */
window.FBEED = {

  /* ---------- Contato e dados institucionais ---------- */
  contato: {
    email: "",              // ex.: "contato@fbeed.com.br"
    whatsapp: "",           // só números com DDI+DDD, ex.: "5561999999999"
    instagram: "",          // só o @, ex.: "fbeed.df"
    youtube: "",            // URL completa do canal
    endereco: "Brasília – DF",
    cnpj: ""                // ex.: "00.000.000/0001-00"
  },

  /* ---------- Diretoria ---------- */
  diretoria: [
    { nome: "Lucas Vinícius Bezerra da Silva", cargo: "Presidente" },
    { nome: "Williams Silva Lima", cargo: "Vice-Presidente" }
    // { nome: "Nome", cargo: "Diretor(a) Administrativo(a) e Financeiro(a)" },
    // { nome: "Nome", cargo: "Diretor(a) Técnico(a) e de Competições" },
  ],

  /* ---------- Transparência (deixe url "" para mostrar "em breve") ---------- */
  documentos: [
    { titulo: "Estatuto Social", url: "" },
    { titulo: "Ata da Assembleia Geral Extraordinária de reforma", url: "" },
    { titulo: "Certidões e regularidade fiscal", url: "" },
    { titulo: "Termos de fomento e parcerias", url: "" },
    { titulo: "Prestações de contas", url: "" }
  ],

  /* ---------- Mídias ----------
     Fotos: arquivos em /assets/fotos/<nome>.jpg (miniaturas em /assets/fotos/thumb/).
     A ordem abaixo é a ordem da galeria. "heroi" = fotos da faixa do topo.
     Vídeos: "local" = arquivo em /assets/video; os demais tocam do Google Drive
     (pasta compartilhada por link) — o ideal é migrar para o YouTube.          */
  midia: {
    heroi: ["01","10","14","27","02","26","08","12","15","11"],
    eventoNextLevel: ["27","14","26"],
    fotos: ["27","01","02","14","10","26","08","12","13","15","16","11","09","18",
            "03","07","23","24","25","06","17","28","19","20","21","22","04","05"],
    videos: [
      { local: "assets/video/cerrado-cup.mp4", capa: "assets/video/cerrado-cup.jpg" },
      { drive: "1oMcRPmWWKW8E4pAQ1vjua2sz7-qavqaS" }, { drive: "1mlkgd5CDwjSjf0hvoV-nFrsGFjF2BkZA" },
      { drive: "1jZX-jiQnBcFNBwZdSESiHioM5ENpoXWi" }, { drive: "1W8HsQNXZNgkzATDkMCB-VhQIsAoPRKdC" },
      { drive: "1zBVEjZHAu9_DHWeoAYzjxIuqbJP3ClKj" }, { drive: "1TduJSYh7570GK3hFubzCeQPq53i0LLnA" },
      { drive: "1eaNThbWdMs9k6rlpvXyexePSHj11DbA4" }, { drive: "1X17X_OUtjxum_Z1C5e7BNz-TRBy9gVU-" },
      { drive: "1zf7nOqy8PfOm8Junimy01l8YH82NLFGp" }, { drive: "1SiVBonF8Bp-KIg8tGq9XdoVuX-DaHTho" },
      { drive: "1S-7pHB8Y4kZSLrDWPPUv3daRARZsUkm3" }, { drive: "1HSNFieURK82ukIKtHF1tWSyFtOOCF3YH" },
      { drive: "1i0NiIv6PKn4L9Qa3bvkMH_sfWABixW6F" }
    ]
  }
};
