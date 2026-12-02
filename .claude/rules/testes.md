# Testes (D-47)

- Unidade para regra pura; integração contra Postgres real em contêiner; ponta a ponta com
  verificação de acessibilidade; desempenho no volume de NFR-01.
- O teste leva o ID da regra ou do critério no nome: `RN-ATU-004`, `RF-PES-001 CA-2`.
- A função que aplica uma regra cita o ID num comentário curto.
- Pronto é o que está em `docs/11 §7`: critérios de aceite com teste passando, lint, tipos e build
  limpos, permissões testadas por papel, telas verificadas com teclado e axe, auditoria registrando.
- Mudou `src/lib/regras/regras.js`: rode `node src/lib/regras/testar.cjs` (D-58).
