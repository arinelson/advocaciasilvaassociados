# 🏛️ Silva & Associados - Advocacia e Consultoria Jurídica

Site profissional e moderno para escritório de advocacia, desenvolvido com Next.js 15, TypeScript e Tailwind CSS.

## ✨ Características

- 🎨 **Design Responsivo** - Adaptado para todos os dispositivos
- ⚡ **Performance Otimizada** - Build estático e carregamento rápido
- 🔒 **Conformidade LGPD** - Proteção completa de dados
- ⚖️ **Ética OAB** - Em conformidade com o Código de Ética
- 📱 **Mobile-First** - Experiência excepcional em qualquer tela
- 🎯 **SEO Otimizado** - Melhor visibilidade nos buscadores

## 🚀 Tecnologias Utilizadas

- **Framework**: Next.js 15 com App Router
- **Linguagem**: TypeScript 5
- **Estilização**: Tailwind CSS 4
- **Componentes**: shadcn/ui
- **Ícones**: Lucide React
- **Deploy**: Vercel / Netlify / GitHub Pages

## 📋 Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Git

## 🛠️ Instalação Local

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/silva-associados-advocacia.git

# Entre no diretório
cd silva-associados-advocacia

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📦 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Servidor de produção
npm start

# Verificar código
npm run lint

# Verificar tipos TypeScript
npm run type-check
```

## 🌐 Deploy

### 🟢 Vercel (Recomendado)

1. **Crie conta no [Vercel](https://vercel.com)**
2. **Conecte seu repositório GitHub**
3. **Configure as variáveis de ambiente (se necessário)**
4. **Deploy automático** ao fazer push para main

```bash
# Push para GitHub (deploy automático)
git add .
git commit -m "Deploy: versão final"
git push origin main
```

### 🔵 Netlify

1. **Crie conta no [Netlify](https://netlify.com)**
2. **Arraste a pasta `.next` para o deploy**
3. **Ou conecte seu repositório GitHub**

#### Build Settings (Netlify):
- **Build command**: `npm run build`
- **Publish directory**: `.next`
- **Node version**: `18`

### 📚 GitHub Pages

1. **Configure GitHub Pages no repositório**
2. **Use GitHub Actions para build automático**

#### Arquivo `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - uses: actions/setup-node@v2
      with:
        node-version: '18'
    - run: npm install
    - run: npm run build
    - uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: .next
```

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env.local` para desenvolvimento:

```env
# Configurações (se necessário)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Estrutura do Projeto

```
silva-associados-advocacia/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Página inicial
│   │   ├── politica-privacidade/  # Política de privacidade
│   │   ├── termos-uso/           # Termos de uso
│   │   └── lgpd/                # LGPD
│   ├── components/
│   │   └── ui/                  # Componentes shadcn/ui
│   └── lib/
├── public/                       # Arquivos estáticos
├── .gitignore                   # Arquivos ignorados
├── README.md                    # Este arquivo
└── package.json                 # Dependências e scripts
```

## 📱 Páginas do Site

- **/** - Página inicial com apresentação completa
- **/politica-privacidade** - Política de privacidade LGPD
- **/termos-uso** - Termos de uso e condições
- **/lgpd** - Informações detalhadas sobre LGPD

## 🎨 Personalização

### Cores e Identidade Visual

As cores estão definidas no Tailwind CSS:

- **Azul Marinho**: `#0C1B33` (confiança)
- **Dourado**: `#C5A059` (sofisticação)
- **Texto**: `#333333` (leitura)
- **Fundo**: `#F4F4F4` (off-white)

### Conteúdo

Para personalizar o conteúdo:

1. **Edite `src/app/page.tsx`** para página principal
2. **Modifique as subpáginas** em suas respectivas pastas
3. **Atualize informações de contato** no footer

## 🚀 Performance

O site está otimizado para:

- ⚡ **Core Web Vitals** - Pontuação máxima
- 📱 **First Contentful Paint** - Carregamento rápido
- 🔄 **Time to Interactive** - Interatividade imediata
- 📊 **SEO Score** - Otimização para buscadores

## 🔒 Segurança e Conformidade

- ✅ **LGPD Compliance** - Proteção de dados
- ✅ **OAB Ethics** - Código de ética da OAB
- ✅ **HTTPS Ready** - Configuração SSL
- ✅ **No Promises** - Sem promessas de resultados

## 🐛 Troubleshooting

### Problemas Comuns

**Build falha:**
```bash
# Limpe cache e reinstale
rm -rf .next node_modules
npm install
npm run build
```

**Erro de dependências:**
```bash
# Use versões exatas
npm install --legacy-peer-deps
```

**Deploy não funciona:**
- Verifique variáveis de ambiente
- Confirme build command no host
- Verifique Node version (18+)

## 📞 Suporte

Para dúvidas ou suporte:

- 📧 **Email**: contato@silvaassociados.adv.br
- 🌐 **Site**: https://silva-associados.adv.br
- 📱 **WhatsApp**: (11) 98765-4321

## 📄 Licença

Este projeto é propriedade de Silva & Associados Advocacia e Consultoria Jurídica.

---

**Desenvolvido com ❤️ para Silva & Associados**