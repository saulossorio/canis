# Interface (D-38, D-57, docs/05)

- As telas portam o protótipo de `design/` (D-57): mesma marcação, espaçamentos e comportamento. Só as cores seguem os tokens da marca, abaixo.
- Cores, espaços, raios e fontes só por token de `src/app/globals.css`. Nenhuma cor no componente.
- O verde da marca (#8dc63f) é preenchimento com texto escuro e acento. Nunca texto nem contorno
  sobre branco: 2,04:1 reprova em WCAG 2.2 AA. Texto e contorno usam `--brand-text` e `--brand-line`.
- Sucesso não é verde da marca. Estado sempre com cor mais ícone mais texto (RN-SAU-003).
- Todo texto visível vem de `messages/*.json`, nos três idiomas (D-39). Nada escrito no componente.
- Teclado em tudo, foco visível, alvo WCAG 2.2 AA. Checklist em `docs/05 §10`.
