# Arquitetura (D-46, docs/09 §3)

- Monólito modular. Um aplicativo, um banco, módulos com fronteiras claras.
- Cada módulo vive em `src/modules/<modulo>/` com os mesmos arquivos:
  `schema.ts`, `validators.ts`, `service.ts`, `repository.ts`, `permissions.ts`, `ui/`, `tests/`.
- Regra de negócio só no serviço. A tela não decide nada.
- Repositório só fala com o banco. Serviço não escreve SQL solto na tela.
- Cada caso de uso roda numa transação, junto com o registro de auditoria (docs/16 §6).
- Listas derivadas são consultas, nunca cópias (docs/02).
- Toda lista é paginada, filtrada e ordenada no servidor.
- Abstração só depois da terceira repetição. Sem metaprogramação.
- Listas controladas, colunas de importação e exportação e validações vêm de `src/lib/regras/regras.js`, fonte única no Canis (D-58). Nunca copie listas ou regras.
