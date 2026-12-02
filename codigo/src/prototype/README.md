# Módulos do protótipo

Copiados do protótipo do Claude Design (`design/Canis_ Sistema web de eventos/`), sem alteração, salvo as mudanças
aprovadas pelo dono do produto listadas abaixo e em `docs/16`, seção 10.
Guardam o estado, as regras, os dados fictícios e as partes da tela que o protótipo monta em
código. A tela principal é `src/ui/canis-view.tsx`, gerada de `src/ui/Canis.dc.html`, cópia do template
do protótipo com as mudanças aprovadas listadas abaixo.

| Arquivo | Conteúdo |
|---|---|
| `canis-data.js` | Dados fictícios do Anexo A (docs/15) e listas controladas |
| `canis-core.js` | Regras puras: datas, CNPJ e outras identificações, e-mail, saúde do registro |
| `canis-app.js` | Estado, rotas, ações, desfazer, avisos e exportação |
| `canis-lists.js` | Listas, filtros e colunas |
| `canis-records.js` | Detalhe dos registros e abas |
| `canis-forms.js` | Formulários |
| `canis-dialogs.js` | Diálogos e paleta de comandos |

## Mudanças aprovadas sobre o protótipo

| Data | Arquivos | Mudança |
|---|---|---|
| 21/10/2026 | `canis-forms.js`, `canis-core.js`, `canis-lists.js` | Identificação da empresa opcional (RN-EMP-001): CNPJ e identificação sem asterisco; vazios, o formulário avisa "Sem CNPJ, fica mais difícil achar duplicados" e salva; a saúde mostra "Sem identificação" (Atenção); o filtro Situação da identificação ganhou esse valor (`docs/16` §10, item 29) |
| 21/10/2026 | `canis-records.js` e `src/ui/Canis.dc.html` | Barra superior recolhível: a seta no canto da barra recolhe, a seta no alto da barra lateral traz de volta, e o navegador lembra a escolha. A tela passa a ser gerada da cópia do template em `src/ui/` (`docs/16` §10, item 31) |
