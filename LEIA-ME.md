# X-Troca App — Guia de Deploy

## Estrutura de arquivos
```
x-troca-app/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── src/
    ├── main.jsx
    └── App.jsx
```

---

## PASSO 1 — Criar conta no GitHub (gratuito)
1. Acesse https://github.com e clique em **Sign up**
2. Crie sua conta (pode ser com o mesmo e-mail do WordPress)

---

## PASSO 2 — Fazer upload dos arquivos no GitHub
1. Após logar, clique em **New repository** (botão verde)
2. Nome: `x-troca-app` → clique em **Create repository**
3. Na tela seguinte, clique em **uploading an existing file**
4. Arraste **todos os arquivos e a pasta `src`** para a área de upload
5. Clique em **Commit changes**

---

## PASSO 3 — Deploy no Vercel (gratuito)
1. Acesse https://vercel.com e clique em **Sign up with GitHub**
2. Clique em **Add New Project**
3. Selecione o repositório `x-troca-app`
4. Vercel detecta automaticamente o Vite — clique em **Deploy**
5. Em ~2 minutos seu app estará em: `x-troca-app.vercel.app`

---

## PASSO 4 — Apontar app.x-troca.com para o Vercel
No painel Vercel:
1. Vá em **Settings → Domains**
2. Digite: `app.x-troca.com` → clique em **Add**
3. O Vercel mostrará um registro CNAME para adicionar no DNS

No painel da sua hospedagem (cPanel/Registro.br):
1. Acesse **Gerenciar DNS** do domínio x-troca.com
2. Adicione um registro:
   - **Tipo:** CNAME
   - **Nome:** app
   - **Destino:** cname.vercel-dns.com
3. Aguarde até 24h para propagar (geralmente < 1h)

---

## PASSO 5 — Adicionar botão no WordPress
No WordPress, edite a página ou menu onde quer o acesso:
- URL do botão: `https://app.x-troca.com`
- Texto: "Acessar Plataforma" ou "Ver Matches"

Ou use este shortcode num bloco HTML personalizado:
```html
<a href="https://app.x-troca.com" 
   style="background:#c9a24e;color:#0a0f1e;padding:12px 28px;
          border-radius:8px;font-weight:700;text-decoration:none;
          display:inline-block;">
  ⚡ Acessar X-Troca
</a>
```

---

## Custo total
- GitHub: **Gratuito**
- Vercel: **Gratuito** (até 100GB banda/mês)
- Subdomínio app.x-troca.com: **Gratuito** (usa DNS do seu domínio)
