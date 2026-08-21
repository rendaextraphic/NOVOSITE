/** @type {import('next').NextConfig} */
const nextConfig = {
  // Desativado: @react-pdf/renderer tem incompatibilidades conhecidas com a
  // dupla renderização/efeitos do Strict Mode em desenvolvimento (React 18),
  // causando falhas intermitentes ao gerar PDFs.
  reactStrictMode: false,
  // ffmpeg.wasm precisa de SharedArrayBuffer -> exige estes headers (COOP/COEP).
  // Aplicados apenas nas rotas que usam ffmpeg.wasm, para não afetar o restante do site
  // (esses headers isolam a página e podem quebrar embeds/iframes em outras rotas, como
  // o preview de PDF do criador de currículo).
  async headers() {
    return [
      {
        source: '/(converter-audio|converter-video|extrair-audio|cortar-audio)',
        headers: [
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Cross-Origin-Embedder-Policy', value: 'require-corp' },
        ],
      },
    ];
  },
  webpack: (config) => {
    // @react-pdf/renderer (via pdfkit/fontkit) referencia módulos Node que não existem
    // no navegador. Sem esses fallbacks, o bundle do cliente pode falhar ao carregar
    // e gerar um erro genérico de "client-side exception".
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      canvas: false,
      path: false,
      zlib: false,
      stream: false,
    };
    config.experiments = { ...config.experiments, asyncWebAssembly: true, layers: true };
    return config;
  },
};

module.exports = nextConfig;
