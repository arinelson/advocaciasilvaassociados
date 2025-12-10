# 🚀 Guia Rápido de Deploy

Este guia mostra como fazer o deploy do site Silva & Associados em diferentes plataformas.

## 📋 Pré-requisitos

- Conta no provedor de hospedagem (Vercel/Netlify/GitHub)
- Repositório GitHub com o código
- Node.js 18+ instalado localmente

## 🟢 Vercel (Recomendado)

### Método 1: GitHub Integration (Automático)

1. **Acesse [vercel.com](https://vercel.com)**
2. **Clique em "New Project"**
3. **Conecte seu GitHub**
4. **Selecione o repositório `silva-associados-advocacia`**
5. **Configure as settings:**
   - Framework: `Next.js`
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Node Version: `18.x`

6. **Clique em "Deploy"**

### Método 2: CLI Vercel

```bash
# Instale o Vercel CLI
npm i -g vercel

# Faça login
vercel login

# Deploy
vercel --prod
```

## 🔵 Netlify

### Método 1: Drag & Drop

1. **Execute o build localmente:**
   ```bash
   npm run build
   ```

2. **Compacte a pasta `.next`:**
   ```bash
   zip -r netlify-deploy.zip .next
   ```

3. **Arraste o arquivo para [netlify.com](https://netlify.com)**

### Método 2: GitHub Integration

1. **Acesse [netlify.com](https://netlify.com)**
2. **Clique em "New site from Git"**
3. **Conecte seu GitHub**
4. **Configure:**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: `18`

## 📚 GitHub Pages

### Método Automático (GitHub Actions)

1. **Crie um repositório GitHub**
2. **Habilite GitHub Pages:**
   - Vá para Settings → Pages
   - Source: "GitHub Actions"

3. **O workflow já está configurado!** 
   - Push para `main` = Deploy automático

### Método Manual

```bash
# Build
npm run build

# Copiar para branch gh-pages
git subtree push --prefix .next origin gh-pages
```

## 🔧 Configurações Importantes

### Variáveis de Ambiente

Se necessário, configure no painel do seu host:

```env
NEXT_PUBLIC_SITE_URL=https://seu-dominio.com
NEXT_TELEMETRY_DISABLED=1
```

### Domínio Personalizado

#### Vercel:
1. Vá para Project Settings → Domains
2. Adicione seu domínio
3. Configure DNS conforme instruções

#### Netlify:
1. Vá para Site settings → Domain management
2. Adicione domínio customizado
3. Configure DNS

#### GitHub Pages:
1. Vá para Settings → Pages → Custom domain
2. Adicione domínio
3. Configure DNS

## 📊 Performance e SEO

O site já está otimizado com:

- ✅ **Build estático** - Carregamento instantâneo
- ✅ **Sitemap.xml** - Para Google/Bing
- ✅ **Robots.txt** - Para crawlers
- ✅ **Metadados Open Graph** - Para redes sociais
- ✅ **Imagens otimizadas** - WebP/AVIF
- ✅ **Core Web Vitals** - Performance máxima

## 🐛 Troubleshooting

### Erros Comuns

**Build falha no Vercel:**
- Verifique Node version (18+)
- Limpe cache: `rm -rf .next`

**Deploy falha no Netlify:**
- Verifique build command: `npm run build`
- Output directory: `.next`

**GitHub Pages não funciona:**
- Verifique se Actions está habilitado
- Confirme se branch é `main`

### Performance Lenta

1. **Verifique Core Web Vitals:**
   ```bash
   npm install -g lighthouse
   lighthouse https://seu-site.com
   ```

2. **Otimize imagens** (já configurado)
3. **Ative cache** (já configurado)

## 📞 Suporte Técnico

### Durante o Deploy:
- **Vercel**: [vercel.com/support](https://vercel.com/support)
- **Netlify**: [netlify.com/support](https://netlify.com/support)
- **GitHub**: [github.com/support](https://github.com/support)

### Problemas com o Código:
1. **Verifique o build local:**
   ```bash
   npm run build
   npm start
   ```

2. **Verifique logs de erro**
3. **Teste em ambiente de desenvolvimento**

## 🎉 Pós-Deploy

### Verificações Essenciais:

1. **Acesse o site** em todos os dispositivos
2. **Teste todas as páginas**:
   - Home (/)
   - Política de Privacidade (/politica-privacidade)
   - Termos de Uso (/termos-uso)
   - LGPD (/lgpd)

3. **Verifique SEO:**
   - Title tags
   - Meta descriptions
   - Open Graph

4. **Teste formulário de contato**
5. **Verifique responsividade**

### Monitoramento:

- **Google Analytics** (adicione ao layout)
- **Google Search Console**
- **Core Web Vitals**

---

## 🚀 Deploy Automático Configurado!

Seu site está pronto para deploy automático em qualquer plataforma. 

**Recomendação:** Use **Vercel** para melhor performance e facilidade de uso.

**Deploy final concluído! 🎉**