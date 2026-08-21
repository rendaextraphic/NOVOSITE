# Phics Compressor

Plataforma web de ferramentas gratuitas para PDF, imagens, áudio, vídeo e criação de currículos, construída com Next.js (App Router), TypeScript e Tailwind CSS.

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse http://localhost:3000

## Build de produção

```bash
npm run build
npm run start
```

## Deploy na Vercel

1. Suba este repositório para o GitHub/GitLab/Bitbucket.
2. Importe o repositório na Vercel (vercel.com/new).
3. Nenhuma variável de ambiente é obrigatória para o funcionamento básico.
4. Deploy.

## Arquitetura de processamento

- **QR Code, conversão de imagens, criação de currículo**: 100% no navegador (Canvas API / `@react-pdf/renderer`). Não há envio de arquivos para servidor.
- **Compressão de PDF**: processada em uma API Route (`app/api/comprimir-pdf`) usando `pdf-lib`, rodando em uma função serverless da Vercel. Limite atual: 25MB por arquivo.
- **Conversão de áudio, conversão de vídeo, extração de áudio, corte de áudio**: processadas no navegador via `ffmpeg.wasm` (FFmpeg compilado para WebAssembly). Isso evita os limites de tempo de execução e tamanho de função das serverless functions da Vercel, mas depende do processador/memória do dispositivo do usuário — arquivos muito grandes podem ser lentos.

  Os headers `Cross-Origin-Opener-Policy` / `Cross-Origin-Embedder-Policy` (configurados em `next.config.js`) são necessários para o `ffmpeg.wasm` funcionar (`SharedArrayBuffer`).

## O que já está pronto e funcional

- Estrutura completa Next.js App Router + Tailwind + tema claro/escuro
- Homepage com busca de ferramentas, cards e categorias
- Gerador de QR Code (URL, texto, WhatsApp, e-mail, telefone, Wi-Fi) — real
- Compressor de PDF — real (server-side)
- Conversor de imagens (JPG/PNG/WEBP, múltiplos arquivos, download em ZIP) — real
- Conversor de áudio (MP3/WAV/M4A/AAC/OGG/FLAC) — real (ffmpeg.wasm)
- Conversor de vídeo (MP4/WEBM/MOV/AVI/MKV, com resolução) — real (ffmpeg.wasm)
- Extrator de áudio de vídeo — real (ffmpeg.wasm)
- Cortador de áudio com waveform interativa (arrastar para selecionar) — real
- Criador de currículo com formulário completo, preview em tempo real, 4 templates (Moderno, Minimalista, Corporativo, Criativo), download em PDF A4 e impressão — real
- Separador de Pedidos para marketplace (personalização + prazo de envio), com PDF em A4 (1 a 6 fichas por folha) ou etiqueta 100x150mm — real
- Gerador de Molde de Sacola: die-line paramétrico e vetorial (SVG), 2 modelos, sangria, área segura, upload de arte com mover/redimensionar/girar, aviso de DPI, modo faca/arte, exportação real-scale em SVG/PDF/PNG — real
- Páginas institucionais (sobre, contato, privacidade, termos), sitemap.xml e robots.txt

## O que ainda falta (próximos passos sugeridos)

Estas ferramentas estão listadas na página `/ferramentas` como "Em breve" e ainda precisam ser implementadas, seguindo o mesmo padrão de arquitetura já estabelecido no projeto:

- PDF → imagens / Imagens → PDF (sugestão: `pdf-lib` + `pdf.js` para renderização de páginas)
- Juntar / separar / girar PDF (sugestão: `pdf-lib`, que já está no projeto)
- Modelos 3, 4 e 5 do gerador de sacola (alça vazada, alça de fita, boutique — exigem lógica de furos/alças adicional)
- Preview 3D do molde de sacola
- Editor de arte completo estilo Canva (texto, formas, código de barras, múltiplos elementos por face)
- Gestão de cor CMYK real (o navegador trabalha nativamente em RGB)

## Importante

Este projeto foi gerado sem acesso à internet no ambiente de geração, portanto `npm install` e `npm run build` não foram executados/validados automaticamente aqui. Recomenda-se rodar `npm run build` localmente antes do deploy para capturar qualquer erro de tipagem.
