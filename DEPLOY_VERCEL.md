# Deploy TecFisDigital na Vercel

Este projeto foi configurado para deploy estático na Vercel. Siga as instruções abaixo para fazer o deploy.

## Pré-requisitos

- Conta na Vercel (https://vercel.com)
- Git instalado localmente
- Node.js 18+ e npm/pnpm instalados

## Passos para Deploy

### 1. Preparar o Repositório Git

```bash
cd tecfisdigital
git init
git add .
git commit -m "Initial commit: TecFisDigital website"
```

### 2. Criar Repositório no GitHub

1. Acesse https://github.com/new
2. Crie um novo repositório chamado `tecfisdigital`
3. Copie o URL do repositório

### 3. Fazer Push para GitHub

```bash
git remote add origin https://github.com/seu-usuario/tecfisdigital.git
git branch -M main
git push -u origin main
```

### 4. Deploy na Vercel

#### Opção A: Via Dashboard Vercel

1. Acesse https://vercel.com/dashboard
2. Clique em "Add New..." → "Project"
3. Selecione o repositório `tecfisdigital`
4. Clique em "Import"
5. Vercel detectará automaticamente as configurações (Vite, build estático)
6. Clique em "Deploy"

#### Opção B: Via CLI Vercel

```bash
npm install -g vercel
vercel
```

Siga as instruções interativas para fazer o deploy.

## Configurações Importantes

### Variáveis de Ambiente (se necessário)

Se você precisar adicionar variáveis de ambiente:

1. Vá para Project Settings → Environment Variables
2. Adicione as variáveis necessárias (ex: VITE_*)
3. Redeploy o projeto

### Domínio Customizado

1. Vá para Project Settings → Domains
2. Adicione seu domínio customizado
3. Configure os DNS records conforme instruções da Vercel

## Estrutura do Projeto

```
tecfisdigital/
├── client/                 # Frontend React
│   ├── public/            # Arquivos estáticos
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   ├── pages/         # Páginas
│   │   ├── index.css      # Estilos globais
│   │   └── App.tsx        # App principal
│   └── index.html         # HTML de entrada
├── vercel.json            # Configuração Vercel
├── vite.config.ts         # Configuração Vite
├── package.json           # Dependências
└── tsconfig.json          # Configuração TypeScript
```

## O que foi removido para compatibilidade

- ❌ Express.js (servidor backend)
- ❌ Scripts de build com esbuild
- ❌ Diretório `server/` (não é utilizado)

## O que foi adicionado

- ✅ `vercel.json` - Configuração de roteamento SPA
- ✅ `.vercelignore` - Arquivos a ignorar no build
- ✅ Build estático puro com Vite

## Troubleshooting

### Build falha com erro de dependências

```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm run build
```

### Rotas não funcionam após deploy

Verifique se o `vercel.json` está configurado corretamente com as rewrites para SPA.

### Variáveis de ambiente não aparecem

Certifique-se de que as variáveis foram adicionadas no dashboard da Vercel antes de fazer o deploy.

## Monitoramento

Após o deploy:

1. Acesse o dashboard da Vercel
2. Vá para "Analytics" para ver métricas de performance
3. Configure alertas se necessário

## Suporte

Para mais informações sobre deploy na Vercel, consulte:
- https://vercel.com/docs
- https://vitejs.dev/guide/static-deploy.html

---

**Projeto:** TecFisDigital - Soluções Empresariais Completas  
**Data:** 2026-03-14  
**Versão:** 1.0.0
