# Planner Escolar Familiar — histórico de versões

## v2.3.2 — 20/12/2026
- Senha nova com no mínimo 8 caracteres (cadastro e troca de senha). Quem já tem senha de 6 continua entrando normalmente.

## v2.3.1 — 19/12/2026
- Abertura mais leve: o leitor de PDF (~95 KB comprimido) é baixado só na primeira importação de PDF.

## v2.3.0 — 19/12/2026
- Confirmações e campos de digitação no design comum (core/js/dialogs.js), no lugar das caixas do navegador: remover acesso, renomear e excluir planner, excluir registro, importar e nova senha.
- Excluir planner: o nome é conferido na própria janela, que mostra o erro sem fechar.

## v2.2.1 — 17/12/2026
- "Sair" desconecta só este navegador (scope local). Antes, sair derrubava a sessão em todos os aparelhos.
- Trocar a senha continua desconectando todos os aparelhos, por segurança.
- O uso da IA passa a ser registrado pela função no servidor (tabela ai_eventos).

Reúne os antigos arquivos LEIA-ME (mais recente primeiro). Novas versões: acrescentar no topo.

## v2.2.0 — base comum (15/12/2026)
- Visual da família de apps (westterj.github.io/core): menu lateral marinho no lugar das abas, destaque roxo, fonte Inter, ícones desenhados, tema claro/escuro.
- Login no modelo comum; seletor de planner e papel no topo.
- Celular: barra inferior (Início, Registros, +, Importar, Ajustes) e menu ☰ com Usuários e Sair. A barra respeita as permissões (leitor não vê + nem Importar).
- css/estilos.css trocado por css/app.css; novo js/08-layout.js. Nenhuma regra de dados mudou.

## LEIA-ME-v2.1.0

```text
Planner Escolar Familiar v2.1.0 — escolher usuários em vez de digitar o e-mail

O que mudou
- Aba Usuários (administrador geral): lista todos os usuários cadastrados. Em cada um, escolha Sem acesso, Leitor ou Editor para o planner aberto. "Sem acesso" remove. Também dá para Pausar/Reativar.
- O campo de e-mail continua, agora para convidar quem ainda não tem conta (vira convite pendente).
- Quem administra um planner genérico (não o administrador geral) continua usando o e-mail: a lista de todos os usuários do sistema só aparece para o administrador geral, por privacidade.

Banco de dados
- A função sp_all_users já foi aplicada no Supabase (registro em schema_v2_1.sql). Não precisa rodar nada.

Como publicar
- Suba para o GitHub: js/00-config.js, js/05-usuarios.js, sw.js, ARQUITETURA.md, LEIA-ME-v2.1.0.txt, schema_v2_1.sql.
- Abra o app, Ctrl+Shift+R, e confira "APP v2.1.0" no topo. Se não mudar, é cache (veja o aviso do service worker).

Como testar
1. Usuários > deve listar você (administrador geral), wconcursos.gyn e sararosasilva5.
2. Mude um usuário para Leitor: ele passa a ver o Marista só para leitura. Volte para Sem acesso e ele deixa de ver.
```

## LEIA-ME-v2.0.0

```text
Planner Escolar Familiar v2.0.0 — módulo de usuários e planners

O que mudou
- Vários planners: o Marista (os dados atuais) e planners genéricos que cada usuário pode criar.
- Permissão por usuário e por planner: Leitor, Editor ou Admin (Admin só em planner genérico). Dá para pausar o acesso sem remover.
- Administrador geral (você): acesso total a todos os planners, inclusive os genéricos de outros usuários, com aviso na tela.
- Convite por e-mail: se a pessoa ainda não tem conta, o acesso é liberado no primeiro login com aquele e-mail.
- Quem não é membro do Marista não vê esse planner. Antes, qualquer conta logada no projeto via tudo.
- Código separado em css/ e js/ (veja ARQUITETURA.md) e script de verificação.

Como publicar (nesta ordem, na mesma sessão)
1. No Supabase > SQL Editor: abra schema_v2.sql, troque 'SEU_EMAIL_AQUI' (bloco 3) pelo e-mail da sua conta e execute.
   Se o e-mail estiver errado, nada é alterado e o erro explica.
2. Confira com as consultas que estão no fim do arquivo (sem_planner deve ser 0).
3. Suba para o GitHub: index.html, sw.js, css/, js/, scripts/, ARQUITETURA.md, schema_v2.sql, LEIA-ME-v2.0.0.txt.
   Mantenha manifest.webmanifest, os ícones e o supabase-config.js. Pode apagar schema.sql e README.txt antigos.
4. Abra o app, entre com sua conta e vá em Usuários para conferir quem entrou como Editor no Marista.

Observações
- Entre o passo 1 e o passo 3 o app antigo não consegue gravar provas (elas passam a exigir um planner).
- A função dynamic-service (IA) não foi alterada; o app só deixa importar quem é Editor/Admin do planner.
- Planners genéricos: limite de 5 por usuário; excluir exige digitar o nome do planner.
```

