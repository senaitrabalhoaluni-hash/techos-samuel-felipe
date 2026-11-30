\# REQUISITOS NÃO FUNCIONAIS — TECHOS



\## 1. Introdução



Os Requisitos Não Funcionais (RNF) definem os critérios de qualidade, segurança, desempenho e usabilidade que o sistema TechOS deverá atender.



O objetivo é garantir que o sistema seja seguro, eficiente, confiável e acessível aos seus usuários, seguindo características de qualidade da norma ISO/IEC 25010.



\## 2. Requisitos Não Funcionais



\### RNF01 — Desempenho

O sistema deverá carregar suas principais telas em até 3 segundos em condições normais de utilização e rede estável.



\*\*Categoria:\*\* Eficiência de desempenho.



\### RNF02 — Segurança de autenticação

O sistema deverá exigir autenticação para acessar funcionalidades restritas, impedindo o acesso de usuários não autorizados.



\*\*Categoria:\*\* Segurança.



\### RNF03 — Proteção de senhas

As senhas dos usuários deverão ser armazenadas utilizando algoritmos seguros de hash, como bcrypt, nunca em texto puro.



\*\*Categoria:\*\* Segurança.



\### RNF04 — Controle de acesso

O sistema deverá permitir diferentes níveis de permissão para técnicos e atendentes, restringindo funcionalidades conforme o perfil do usuário.



\*\*Categoria:\*\* Segurança.



\### RNF05 — Usabilidade

As principais funcionalidades deverão ser acessíveis por meio de uma interface organizada, com menus e mensagens de orientação compreensíveis.



\*\*Categoria:\*\* Usabilidade.



\### RNF06 — Responsividade

A interface deverá se adaptar a dispositivos com largura de tela a partir de 375 pixels, sem perda de acesso às funcionalidades principais.



\*\*Categoria:\*\* Flexibilidade.



\### RNF07 — Confiabilidade

O sistema deverá apresentar mensagens de erro compreensíveis quando ocorrerem falhas, sem perder dados já confirmados no banco de dados.



\*\*Categoria:\*\* Confiabilidade.



\### RNF08 — Acessibilidade

As páginas deverão utilizar estrutura HTML semântica, textos alternativos para imagens relevantes e identificação adequada dos campos de formulário, buscando conformidade com WCAG 2.1 nível AA.



\*\*Categoria:\*\* Usabilidade.



\## 3. Referência



Os requisitos foram organizados considerando as características de qualidade da norma ISO/IEC 25010 e as recomendações de acessibilidade WCAG 2.1.



\## 4. Observação



Os critérios apresentados representam metas de qualidade do projeto e deverão ser verificados durante as etapas de desenvolvimento e testes do TechOS.

