/**
 * Telefone como a Tinia identifica o contato: código do país e número, com "+"
 * na frente para o servidor não acrescentar 55. Devolve null se não valer.
 *
 * Sem "+", só a página em português completa com 55; nas outras, um número sem
 * código do país seria um palpite. 10 ou 11 dígitos são DDD e número mesmo
 * quando começam com 55, que também é um DDD (RS).
 *
 * Cópia de app/telefone.ts do site (precisian-io/site). Mudou lá, muda aqui.
 */
export function normalizarTelefone(bruto: string, brasil: boolean): string | null {
  const texto = bruto.trim();
  let n = texto.replace(/\D/g, "");
  const internacional = /^\(?(\+|00)/.test(texto);
  const nacional = /^[1-9]{2}(9\d{8}|[2-8]\d{7})$/;
  if (internacional) n = n.replace(/^00/, "");
  else if (brasil && nacional.test(n.replace(/^0/, ""))) n = "55" + n.replace(/^0/, "");
  else if (!/^55\d{10,11}$/.test(n)) return null;
  if (n.startsWith("55")) return nacional.test(n.slice(2)) ? "+" + n : null;
  return /^[1-9]\d{7,14}$/.test(n) ? "+" + n : null;
}
