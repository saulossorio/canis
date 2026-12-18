# Canis

Recomeço em 14/10/2026 a partir do protótipo do Claude Design (D-57, em `docs/12-registro-de-decisoes.md`).

| Caminho | O que é |
|---|---|
| `codigo/src/` | O app (Next.js). `src/ui/canis-view.tsx` é a tela do protótipo convertida; `src/prototype/` guarda os módulos do protótipo, sem alteração |
| `codigo/src/lib/regras/` | Regras do Canis: listas, colunas, detecção de problemas e duplicados (D-58). O Laika, antes Canis Lite, é projeto à parte com cópia própria. Leia o `README.md` da pasta antes de mudar |
| `codigo/src/lib/segmentos.js` | **Segmentos e subsegmentos** das empresas: os 20 segmentos, os subsegmentos, a tabela CNAE → subsegmento e a equivalência das categorias antigas do Sirius. É o único lugar para mudá-los; o começo do arquivo explica como. Depois, rodar `node src/lib/regras/testar.cjs` na pasta `codigo`. O Laika e o Webb têm o mesmo bloco, cada um com a sua cópia: para mudar em todos, colar o arquivo inteiro no bloco `<script id="segmentos">` de cada um |
| `CLAUDE.md` | Instruções para o Claude Code. Valem para qualquer tarefa nesta pasta |
| `briefing/canis.md` | Resumo atual da especificação, para o dono do produto, em linguagem simples e sem siglas. Em divergência, valem os docs |
| `docs/` | Especificação e decisões, fonte de verdade. Comece por `docs/README.md` |
| `design/` | Protótipo do Claude Design: base de telas, fluxos, funcionalidades e visual. Para ver, abra `design/Canis_ Sistema web de eventos/Canis.html` no navegador |
| `.claude/rules/` | Regras curtas por área, para quem escreve código aqui |

## Como rodar

No Terminal, dentro da pasta `canis/codigo`:

```sh
pnpm install
pnpm dev
```

Depois abra http://localhost:3000 no navegador.

## Publicação

O código está no GitHub (`saulossorio/canis`). Cada push na `main` roda `.github/workflows/pages.yml`, que testa as regras, gera o app como site estático e o publica em https://saulossorio.github.io/canis/. A cópia de trabalho com git fica em `~/OpenClaw/OpenClawWorkspace-Lerdo/repos/canis`; os commits dela chegam sozinhos a esta pasta do Proton, e mudanças feitas aqui são levadas ao GitHub pelo agente Lerdo, que pergunta antes de subir.
