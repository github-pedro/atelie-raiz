// Configuração única do site. Troque aqui quando o domínio e os dados reais forem definidos.

/** Endereço público do site, definido em .env (VITE_SITE_URL). */
export const SITE_URL = import.meta.env.VITE_SITE_URL;

/** [PREENCHER] Nome definitivo, se houver cliente real. */
export const SITE_NAME = 'Ateliê Raiz';

export const WHATSAPP_NUMBER = '5561993840466';
export const WHATSAPP_DISPLAY = '(61) 99384-0466';

export const MENSAGEM_GERAL =
  'Olá! Vim pelo site do Ateliê Raiz e gostaria de fazer um pedido.';

export function mensagemProduto(nomeProduto: string): string {
  return `Olá! Tenho interesse no produto: ${nomeProduto}. Ainda está disponível?`;
}

export function linkWhatsApp(mensagem: string = MENSAGEM_GERAL): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
}

/** [PREENCHER] Dados de contato ainda não definidos. */
export const CONTATO = {
  instagram: '[PREENCHER: @instagram]',
  cidade: '[PREENCHER: cidade]',
  horario: '[PREENCHER: horário de atendimento]',
};
