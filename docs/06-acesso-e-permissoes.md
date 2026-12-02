# 06. Acesso e permissões

## 1. Usuário e Pessoa são entidades diferentes
**DECIDIDO em 13/10/2026 (D-04).**
- **Usuário:** membro da equipe interna que entra no Canis.
- **Pessoa:** contato profissional cadastrado. Não tem login.
- Um Usuário pode estar ligado a uma Pessoa (por exemplo, para aparecer como palestrante interno), mas as duas coisas nunca se misturam.
- Saem da v0.1: "credenciais de login da pessoa" e "senha padrão gerada pelo idioma". Senhas previsíveis e compartilhadas são uma vulnerabilidade, e contatos não precisam de acesso.
- Acesso para pessoas externas (por exemplo, portal de patrocinadores) seria outro produto, fora de escopo.

## 2. Autenticação
**DECIDIDO em 13/10/2026 (D-05).** A biblioteca de autenticação depende da decisão de D-45, e o domínio de e-mail dos convites depende de Q-53. A empresa não usa provedor de identidade corporativo (Google Workspace ou Microsoft 365) para a equipe.

### Entrada no sistema
| Item | Regra |
|---|---|
| Cadastro | Somente por convite de um Administrador. Não existe autocadastro |
| Convite | Link de uso único enviado ao e-mail do usuário, válido por 48 horas |
| Método principal | Chave de acesso (passkey) do dispositivo |
| Método alternativo | Senha com segundo fator obrigatório (aplicativo autenticador) |
| Recuperação | Link por e-mail. Perda do segundo fator exige um Administrador para redefinir |

### Política de senha
Baseada no NIST SP 800-63B revisão 4 (2025):
- Mínimo de 12 caracteres (o NIST exige 8 quando há segundo fator e 15 quando a senha é o único fator).
- Aceitar pelo menos 64 caracteres, espaços e qualquer caractere.
- Sem regras de composição (não exigir número, símbolo ou maiúscula).
- Bloquear senhas comuns e vazadas por comparação com uma lista.
- Sem troca periódica obrigatória. Troca só em caso de suspeita de comprometimento.
- Permitir colar a senha, para uso de gerenciadores de senha.

### Sessão
| Item | Regra |
|---|---|
| Inatividade | Sessão encerra após 2 horas sem uso |
| Duração máxima | 12 horas |
| Reautenticação | Exigida para ações sensíveis: excluir permanentemente, mudar papéis, exportar a tabela completa, se a última autenticação tiver mais de 10 minutos |
| Tentativas | Atraso progressivo após 5 falhas seguidas, e aviso ao usuário por e-mail |
| Dispositivos | O usuário vê suas sessões ativas e pode encerrar as outras |
| Auditoria | Entradas, falhas, redefinições e encerramentos ficam registrados |

### Futuro
Se a empresa adotar um provedor de identidade, o login único (SSO) pode ser adicionado sem mudar o modelo de Usuário.

## 3. Papéis
**DECIDIDO em 13/10/2026 (D-06).** Cada usuário recebe um papel em cada módulo, mais uma marca opcional de Administrador global.

| Papel | Resumo |
|---|---|
| Sem acesso | O módulo não aparece |
| Leitor | Consulta |
| Editor | Operação diária: cria, edita, vincula, arquiva |
| Gestor | Qualidade do módulo: restaura, importa, autoriza exceções, trata a fila de revisão, vê auditoria |
| Administrador (global) | Tudo, em todos os módulos, mais configurações e exclusão permanente |

Módulos: Pessoas, Empresas (inclui Soluções), Eventos (inclui Prêmios), Comunidades. A permissão de exportar é uma opção separada por usuário.

Exemplo: um usuário da equipe de eventos pode ser Editor em Eventos, Editor em Pessoas e Leitor em Empresas.

Isso atende à regra da v0.1 de controlar Empresas e Pessoas de forma independente, sem construir um editor de perfis personalizados.

Ponto de partida: no Sirius todos têm o mesmo acesso. Os papéis continuam necessários porque valores de patrocínio são restritos (Q-12) e porque restaurar e excluir precisam de controle. Na implantação, a maioria dos usuários pode receber Editor em todos os módulos, com poucos Gestores e dois Administradores.

## 4. Matriz de permissões

| Ação | Leitor | Editor | Gestor | Admin |
|---|---|---|---|---|
| Ver registros e detalhes do módulo | ✓ | ✓ | ✓ | ✓ |
| Criar, editar, vincular, desvincular | | ✓ | ✓ | ✓ |
| Confirmar dados | | ✓ | ✓ | ✓ |
| Adicionar notas | | ✓ | ✓ | ✓ |
| Inativar e reativar | | ✓ | ✓ | ✓ |
| Arquivar (com desfazer) | | ✓ | ✓ | ✓ |
| Restaurar do arquivo | | | ✓ | ✓ |
| Autorizar e-mail pessoal e exceções de domínio | | | ✓ | ✓ |
| Mesclar duplicados | | | ✓ | ✓ |
| Importar pelo assistente | | | ✓ | ✓ |
| Importar com "atualizar existentes" | | | ✓ | ✓ |
| Carga completa de todas as entidades | | | | ✓ |
| Exportar | | opção por usuário | ✓ | ✓ |
| Incluir "Não contatar" em exportações | | | ✓ | ✓ |
| Ver valores de patrocínio (Q-12) | | | ✓ | ✓ |
| Ver aba Histórico (auditoria) | | | ✓ | ✓ |
| Excluir permanentemente | | | | ✓ |
| Usuários, papéis, listas controladas, domínios, limites | | | | ✓ |
| Registrar solicitações de titulares (LGPD) | | | | ✓ |

Status: DECIDIDO em 13/10/2026 (D-06). Diferenças em relação à v0.1:
- Arquivar passa a ser permitido ao Editor, porque é reversível e tem desfazer. Restaurar continua restrito.
- Leitor continua sem exportar, como na v0.1.

## 5. Regras de aplicação
**DECIDIDO em 13/10/2026 (D-06, D-46).**
- **RN-ACE-001** Toda permissão é verificada no servidor, em cada leitura e escrita. Esconder botões na tela é conveniência, não segurança.
- **RN-ACE-002** A verificação fica na camada de serviço, nunca apenas no middleware de rotas. Em 2025, uma falha do Next.js (CVE-2025-29927) mostrou que proteção só no middleware pode ser contornada.
- **RN-ACE-003** Quem pode ver um módulo vê todos os registros do módulo. Não há restrição por registro no R1.
- **RN-ACE-004** Campos restritos (valores de patrocínio) são removidos da resposta do servidor para quem não tem permissão, não apenas escondidos na tela.
- **RN-ACE-005** Exportações respeitam as mesmas permissões e restrições de campo.

## 6. Aprovações
**PROPOSTO (D-07).** Não há fila de aprovação no R1. A segurança vem de:
- papéis (só Gestor importa e restaura, só Admin exclui);
- simulação obrigatória antes de importar (ver 08);
- auditoria de tudo (ver 07).

A regra da v0.1 "aprovação do administrador para cargas sensíveis" é substituída por essas três medidas. Pode ser reavaliada se a auditoria mostrar uso indevido.

## 7. Ciclo de vida do usuário
| Estado | Significado |
|---|---|
| Convidado | Convite enviado, ainda não aceito |
| Ativo | Pode entrar |
| Desativado | Não pode entrar. Sessões encerradas na hora |

- Usuários nunca são excluídos: são desativados, para preservar a auditoria.
- Quando alguém sai da empresa, um Admin desativa o usuário no mesmo dia. Registros criados por essa pessoa continuam normalmente.
- O sistema bloqueia qualquer ação que deixe zero Administradores ativos. A recomendação operacional é manter pelo menos dois.
- Mudanças de papel ficam na auditoria com quem mudou e quando.

## 8. Critérios de aceite
- **RF-ACE-001 CA-1** Dado um convite com mais de 48 horas, quando o convidado abre o link, então vê "Convite expirado. Peça um novo ao administrador."
- **RF-ACE-002 CA-1** Dado um usuário com senha, quando entra com a senha correta, então o sistema pede o segundo fator antes de liberar o acesso.
- **RF-ACE-002 CA-2** Dado uma senha da lista de senhas vazadas, quando o usuário tenta cadastrá-la, então o sistema recusa e explica o motivo.
- **RN-ACE-001 CA-1** Dado um Leitor de Pessoas, quando envia diretamente ao servidor uma requisição de edição de pessoa, então a requisição é recusada e a tentativa fica na auditoria.
- **Seção 7 CA-1** Dado um único Admin ativo, quando ele tenta remover a própria marca de Administrador ou se desativar, então a ação é bloqueada com a explicação.
