\# Stack Tecnológica — Projeto TechOS



\## 1. Visão Geral

Este documento define e justifica as tecnologias escolhidas para o desenvolvimento do sistema \*\*TechOS\*\*, voltado à gestão de clientes, equipamentos e ordens de serviço (OS).



\---



\## 2. Tecnologias Selecionadas



| Camada | Tecnologia | Versão / Ambiente | Justificativa Técnica |

| :--- | :--- | :--- | :--- |

| \*\*Frontend\*\* | HTML5, CSS3, JavaScript (ES6+) | Navegadores modernos | Padrão nativo da web, leve, sem necessidade de build complexo e de fácil integração via Fetch API. |

| \*\*Backend / API\*\* | Node.js + Express | Node.js LTS (Porta 3000) | Alta performance em operações I/O assíncronas, ecossistema maduro e facilidade na criação de APIs RESTful. |

| \*\*Documentação API\*\* | Swagger (OpenAPI 3.0) | `swagger-ui-express` | Permite testar endpoints diretamente pelo navegador e mantém o contrato da API documentado. |

| \*\*Banco de Dados\*\* | MySQL | MySQL 8.0 / Workbench | Banco relacional robusto, ideal para garantir integridade referencial entre clientes, equipamentos, técnicos e ordens de serviço. |

| \*\*Autenticação / Segurança\*\* | JWT + bcrypt | Padrão REST | Autenticação stateless via token e armazenamento seguro de senhas com hash. |

| \*\*Versionamento e Gestão\*\* | Git + GitHub | Issues, Milestones, Projects | Rastreabilidade completa de entregas por sprint, histórico de código e controle de releases. |

| \*\*Modelagem e Prototipação\*\* | Draw.io | `.drawio` / `.png` | Criação padronizada dos diagramas de arquitetura e relacionamento de entidades. |



\---



\## 3. Arquitetura de Comunicação

\* \*\*Estilo Arquitetural:\*\* Cliente-Servidor via \*\*API REST\*\*.

\* \*\*Formato de Troca de Dados:\*\* \*\*JSON\*\* sobre protocolo \*\*HTTP\*\*.

\* \*\*Padrão de Organização (Backend):\*\* Separação em camadas (`routes`, `controllers`, `services`/`models` e `config/database`) para facilitar manutenção e testes.

