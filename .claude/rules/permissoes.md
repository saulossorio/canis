# Permissões (D-06, RN-ACE-001, RN-ACE-002)

- Toda função de serviço verifica permissão no servidor, sempre, inclusive em requisição direta.
- Papel por módulo (Leitor, Editor, Gestor) mais Administrador global. Matriz em `docs/06 §4`.
- Campos restritos, como valores de patrocínio, são filtrados no serviço, não escondidos na tela.
- Nunca existe campo para o usuário escrever SQL: D-56 recusou essa forma de consulta.
- Carga completa de importação é só do Administrador; o assistente é do Gestor do módulo.
