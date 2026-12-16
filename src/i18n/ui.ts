export type Lang = 'pt' | 'en';

export const ui: Record<string, [string, string]> = {
    "wn":["nome provisório","working name"],
    "rail-h":["production pipeline","production pipeline"],
    "h1":["Produção não pode cair às 3 da manhã.","Production can't go down at 3 a.m."],
    "lead":["Blindo, meço e escalo o que você já tem rodando: SecOps, observabilidade, pipelines, cloud e IaC — sem reescrever o sistema do zero.","I harden, measure and scale what you already run: SecOps, observability, pipelines, cloud and IaC — without rewriting the system from scratch."],
    "cta1":["Chamar no WhatsApp","Message on WhatsApp"],
    "cta2":["Agendar diagnóstico técnico","Book a technical diagnosis"],
    "ov-foot":["all stages green","all stages green"],
    "foot1":["sonda de direção visual v2 — the pipeline","visual direction probe v2 — the pipeline"],
    "sh-role":["em produção","in production"],
    "sh-h":["O que já subiu pra produção","What's already shipped to production"],
    "sh-sub":["Clientes reais — os números fechados por cliente entram em breve.","Real clients — hard numbers per client coming soon."],
    "sh-pendtag":["[pendente]","[pending]"],
    "sh-pend":["métricas antes/depois por cliente — a preencher","before/after metrics per client — to be filled in"]
  };

export function t(key: string, lang: Lang): string {
  const e = ui[key];
  if (!e) return key;
  return lang === 'en' ? e[1] : e[0];
}
