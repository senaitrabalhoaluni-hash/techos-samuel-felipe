\# USER STORIES — TechOS



\## US01 — Login



\*\*Como\*\* usuário do sistema,  

\*\*quero\*\* realizar login com e-mail e senha,  

\*\*para\*\* acessar as funcionalidades de acordo com meu nível de permissão.



\*\*Critérios de aceitação (BDD):\*\*



\- \*\*Cenário 1 — Login válido\*\*

&#x20; - Dado que o usuário possui cadastro ativo,

&#x20; - Quando informar e-mail e senha corretos,

&#x20; - Então o sistema deverá permitir o acesso ao painel principal.



\- \*\*Cenário 2 — Login inválido\*\*

&#x20; - Dado que o usuário está na tela de login,

&#x20; - Quando informar credenciais incorretas,

&#x20; - Então o sistema deverá apresentar uma mensagem de erro sem permitir o acesso.



\## US02 — Cadastro de Clientes



\*\*Como\*\* atendente,  

\*\*quero\*\* cadastrar clientes com seus dados pessoais e de contato,  

\*\*para\*\* manter os registros organizados no sistema.



\*\*Critérios de aceitação (BDD):\*\*



\- \*\*Cenário 1 — Cadastro válido\*\*

&#x20; - Dado que o atendente está na tela de cadastro,

&#x20; - Quando preencher os campos obrigatórios corretamente,

&#x20; - Então o sistema deverá salvar o cliente.



\- \*\*Cenário 2 — Dados incompletos\*\*

&#x20; - Dado que o atendente está preenchendo o cadastro,

&#x20; - Quando deixar campos obrigatórios vazios,

&#x20; - Então o sistema deverá informar quais dados precisam ser preenchidos.



\## US03 — Cadastro de Equipamentos



\*\*Como\*\* atendente,  

\*\*quero\*\* cadastrar equipamentos vinculados aos clientes,  

\*\*para\*\* manter o histórico dos equipamentos atendidos.



\*\*Critérios de aceitação (BDD):\*\*



\- \*\*Cenário 1 — Cadastro válido\*\*

&#x20; - Dado que existe um cliente cadastrado,

&#x20; - Quando o atendente informar os dados do equipamento e selecionar o cliente,

&#x20; - Então o sistema deverá registrar o equipamento vinculado ao cliente.



\- \*\*Cenário 2 — Cliente não selecionado\*\*

&#x20; - Dado que o atendente está cadastrando um equipamento,

&#x20; - Quando não selecionar um cliente,

&#x20; - Então o sistema deverá solicitar a identificação do cliente.



\## US04 — Abertura de Ordem de Serviço



\*\*Como\*\* atendente,  

\*\*quero\*\* abrir uma ordem de serviço para um equipamento,  

\*\*para\*\* registrar o problema relatado e solicitar atendimento técnico.



\*\*Critérios de aceitação (BDD):\*\*



\- \*\*Cenário 1 — Abertura válida\*\*

&#x20; - Dado que existe um cliente e um equipamento cadastrados,

&#x20; - Quando o atendente preencher a descrição do problema e confirmar a abertura,

&#x20; - Então o sistema deverá criar uma ordem de serviço com status inicial.



\- \*\*Cenário 2 — Informações incompletas\*\*

&#x20; - Dado que o atendente está abrindo uma ordem de serviço,

&#x20; - Quando faltar uma informação obrigatória,

&#x20; - Então o sistema deverá impedir o registro e informar o campo pendente.



\## US05 — Atualização do Status da Ordem de Serviço



\*\*Como\*\* técnico,  

\*\*quero\*\* atualizar o status de uma ordem de serviço,  

\*\*para\*\* manter o andamento do atendimento atualizado.



\*\*Critérios de aceitação (BDD):\*\*



\- \*\*Cenário 1 — Atualização válida\*\*

&#x20; - Dado que o técnico possui permissão e existe uma ordem de serviço,

&#x20; - Quando selecionar um novo status e confirmar,

&#x20; - Então o sistema deverá atualizar o registro.



\- \*\*Cenário 2 — Usuário sem permissão\*\*

&#x20; - Dado que o usuário não possui permissão para atualizar a ordem de serviço,

&#x20; - Quando tentar alterar o status,

&#x20; - Então o sistema deverá bloquear a operação.



\## US06 — Geração de Relatórios



\*\*Como\*\* administrador ou atendente autorizado,  

\*\*quero\*\* visualizar relatórios das ordens de serviço,  

\*\*para\*\* acompanhar os atendimentos e analisar os resultados.



\*\*Critérios de aceitação (BDD):\*\*



\- \*\*Cenário 1 — Relatório disponível\*\*

&#x20; - Dado que existem ordens de serviço cadastradas,

&#x20; - Quando o usuário autorizado solicitar um relatório,

&#x20; - Então o sistema deverá apresentar os dados registrados.



\- \*\*Cenário 2 — Nenhum registro encontrado\*\*

&#x20; - Dado que não existem ordens de serviço para os filtros selecionados,

&#x20; - Quando o usuário solicitar o relatório,

&#x20; - Então o sistema deverá informar que nenhum registro foi encontrado.



\---



\## Validação INVEST



As histórias foram elaboradas considerando os seguintes critérios:



\- \*\*I — Independente:\*\* cada história representa uma funcionalidade específica.

\- \*\*N — Negociável:\*\* os detalhes podem ser ajustados durante o desenvolvimento.

\- \*\*V — Valiosa:\*\* cada funcionalidade oferece valor ao usuário.

\- \*\*E — Estimável:\*\* as atividades podem ter sua complexidade estimada.

\- \*\*S — Pequena:\*\* as histórias possuem escopo delimitado.

\- \*\*T — Testável:\*\* cada história possui critérios de aceitação verificáveis.



\*\*Projeto:\*\* TechOS — Sistema de Gestão de Ordens de Serviço.

\*\*Documento:\*\* User Stories e critérios BDD.



