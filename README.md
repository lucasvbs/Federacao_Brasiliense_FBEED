# Site da FBEED – Federação Brasiliense de Esports e Esportes Digitais

Site estático (HTML, CSS e JavaScript puros, sem build), pronto para a Vercel.

```
index.html        página única com todas as seções
styles.css        visual (cores da logo: preto, amarelo e verde)
script.js         montagem das seções, galeria, player de vídeos
config.js         ← EDITE AQUI: contatos, diretoria, documentos, fotos e vídeos
vercel.json       configurações da Vercel (cache e segurança)
assets/           logo, favicon e imagem de compartilhamento (og-image.jpg)
```

## 1. Publicar na Vercel

1. Crie um repositório no GitHub (ex.: `lucasvbs/fbeed-site`) e envie esta pasta inteira.
2. Na Vercel: **Add New → Project → Import** o repositório.
3. Framework Preset: **Other**. Build Command e Output Directory: deixe em branco.
4. **Deploy.** Cada `git push` publica uma nova versão automaticamente.

## 2. Domínio próprio

1. No projeto da Vercel: **Settings → Domains → Add** e digite o domínio (ex.: `fbeed.com.br`).
   Adicione também a versão `www` e deixe uma redirecionando para a outra.
2. A Vercel mostra os registros DNS que precisam ser criados. Copie exatamente os valores
   exibidos lá para o painel onde o domínio foi registrado (Registro.br, por exemplo):
   normalmente um registro **A** para o domínio raiz e um **CNAME** para o `www`.
   No Registro.br, também dá para trocar os servidores DNS pelos da Vercel.
3. O HTTPS (cadeado) é ativado sozinho depois que o DNS propagar (de minutos a algumas horas).

## 3. Atualizar conteúdo (config.js)

- **Contato:** preencha `email`, `whatsapp` (só números, ex.: `5561999999999`), `instagram`, `cnpj`.
  Campos vazios não aparecem no site.
- **Diretoria:** adicione novos membros copiando uma linha. Para usar foto, inclua
  `foto: "assets/diretoria/lucas.jpg"` e coloque o arquivo na pasta.
- **Transparência:** coloque o link (PDF no Drive, por exemplo) em `url`. Sem link, aparece "Em breve".

## 4. Fotos e vídeos

Hoje as mídias carregam direto das pastas do Google Drive (compartilhadas por link).
Funciona, mas o Drive é lento para sites e pode limitar acessos em dias de muito tráfego.

**Recomendado para produção (fotos):**
1. Baixe a pasta "FOTOS NEXT LEVEL" do Drive.
2. Reduza as fotos para cerca de 1600 px de largura (≈ 300 KB cada). Ex.: squoosh.app ou TinyPNG.
3. Renomeie como `01.jpg`, `02.jpg` … `28.jpg` (a foto `004.jpg` vira `04.jpg`) e coloque em `assets/fotos/`.
4. Em `config.js`, troque `origem: "drive"` por `origem: "local"`.

**Vídeos:** os arquivos .MOV são grandes (5–67 MB) para hospedar na Vercel.
O ideal é subir no YouTube (podem ser "não listados") e trocar o player — basta pedir.

**Importante:** não remova o compartilhamento "qualquer pessoa com o link" das pastas
enquanto o site usar o Drive, senão as fotos e vídeos somem do site.
