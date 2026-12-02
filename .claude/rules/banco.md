# Banco e migrações (D-45, D-48)

- PostgreSQL. Esquema em `src/modules/<modulo>/schema.ts`, migrações em `db/migrations/`.
- Migrações só para frente. Nunca editar uma migração já aplicada: o hook de pre-commit bloqueia.
- Restrições no banco, não só na aplicação (D-08). UUID v7 e código legível por entidade.
- Datas gravadas em UTC; exibidas em America/Sao_Paulo.
- `sirius_id` e `data_source` em todos os registros que vêm de fora (docs/02, docs/10 §5).
