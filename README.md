# Isabela Lima — Nutricionista em Belém e online

Site institucional de Isabela Lima (@nutri.isabelalimac), nutricionista em
Belém (PA) e online, CRN7 13539 (informado na bio do Instagram). Focos do
perfil: emagrecimento, definição corporal e canetas emagrecedoras, com o
acompanhamento BELA 360º.

Base: template Editorial Oliva Premium (Next.js App Router, TypeScript,
fontes locais Cormorant Garamond + Instrument Sans), personalizado com
paleta marrom-carvão, caramelo/madeira, marfim e rosa antigo (das fotos
dela) e monograma IL. Nav sem sombra/gradiente escuro no hero.

## Contato e pendências

- O link da bio do Instagram é https://linktr.ee/nutri.isabelalima. Não foi
  possível abri-lo para extrair o **número exato de WhatsApp**; por isso
  todos os CTAs apontam para o link da bio e há um `TODO` em `lib/site.ts`.
  Ao confirmar o número, troque `contactUrl` pelo link
  `https://api.whatsapp.com/send?phone=55...`.
- Pendências antes de divulgar: confirmar número de WhatsApp e
  endereço/horários do atendimento presencial com a profissional. Nenhum
  desses dados foi inventado no site. O CRN7 13539 veio da bio pública.

## Desenvolvimento

```sh
npm ci
npm run dev
npm run build
npm run typecheck
```

## Deploy (Vercel)

1. Importe este repositório na Vercel (framework Next.js detectado automaticamente).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL`
   com a URL pública final para metadados absolutos.
3. Deploy a partir da branch `main`.
