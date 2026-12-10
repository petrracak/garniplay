// Links e dados que mudam com frequência ficam aqui, num lugar só.

/** Link do checkout do Garniplay (Hotmart). */
export const CHECKOUT_URL = 'https://pay.hotmart.com/R107667485H?off=1vl8db0a';

export const SITE = {
  title: 'Garniplay | Atividades psicopedagógicas com direção',
  description:
    'Atividades psicopedagógicas organizadas por habilidades e competências para planejar sessões com mais clareza, variedade e intencionalidade.',
  author: 'Fernanda Garnizet',
};

export const LEGAL = {
  terms: '/termos',
  privacy: '/privacidade',
  support: '/suporte',
};

/** Quem vende e responde pelo site (rodapé e textos legais — Decreto 7.962/2013). */
export const COMPANY = {
  name: 'INSTITUTO DE PRATICA DA APRENDIZAGEM E POTENCIALIZACAO HUMANA LTDA',
  cnpj: '35.787.945/0001-80',
  address: 'Rua Rubens José da Roza, 09 · CEP 89230-838 · Joinville/SC',
  email: 'contato@fernandagarnizet.com',
};

/**
 * Rastreamento. O GTM é carregado em todas as páginas.
 * O Pixel da Meta é configurado DENTRO do GTM e dispara no evento `consentEvent`,
 * que o site envia uma única vez por carregamento, e só se o visitante aceitou os cookies.
 */
export const TRACKING = {
  gtmId: 'GTM-TT98GKVT',
  consentEvent: 'garniplay_consent_granted',
  /** parâmetros repassados dos anúncios para o checkout da Hotmart */
  forwardParams: ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'src', 'sck'],
};

/**
 * Upsell do IPS (página /ips, exibida pela Hotmart depois da compra do Garniplay).
 * A compra e a recusa acontecem no widget "Sales Funnel" da Hotmart; os destinos de cada
 * botão (ex.: /obrigado?upsell=aceito e /obrigado) são configurados no funil da Hotmart.
 */
export type UpsellOffer = { installments: string; cash: string };

/** Oferta cheia do IPS (página /ips). */
export const UPSELL: UpsellOffer = {
  installments: '12x de R$ 52,50',
  cash: 'R$ 597 à vista',
};

/**
 * Oferta de 20% do IPS (página /ips-20). O widget é o mesmo código: quem define a oferta
 * é o funil da Hotmart que aponta para /ips-20. Os valores abaixo são só o texto da página.
 */
export const UPSELL_20: UpsellOffer = {
  installments: '12x de R$ [CONFIRMAR]',
  cash: 'R$ [CONFIRMAR] à vista',
};

/** Página de obrigado (/obrigado). Com ?upsell=aceito mostra a versão Garniplay + IPS. */
export const THANKS = {
  /** Área de membros da Hotmart */
  membersUrl: 'https://hotmart.com/pt-br/club/fernanda-garnizet',
  /** E-mail e prazo de resposta da equipe (aparecem no card de suporte) */
  supportEmail: 'suporte@fernandagarnizet.com.br',
  responseTime: 'em até 48 h (dias úteis)',
  /** WhatsApp no formato internacional, só números (ex.: 5511999999999). Vazio = botão escondido. */
  whatsapp: '',
};

/**
 * Vídeos de vendas (VTurb). As seções abaixo do vídeo ficam escondidas e aparecem no pitch,
 * pelo recurso de delay da VTurb (displayHiddenElements, com persist: quem volta vê tudo).
 * revealAt = minutos × 60 + segundos.
 */
export const VSL = {
  account: 'c3613d84-012e-4cdb-8ad4-dfa58be08838',
  garniplay: { player: '6ae8a2a3f2699dc279d256e5', media: '6ae8a156c7321bec2b426f6f', revealAt: 13 * 60 + 56 },
  ips: { player: '6af30f630b42ce3fc9fc9ef2', media: '6af30d3bd74a4698ad55905e', revealAt: 8 * 60 + 35 },
};
