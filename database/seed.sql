USE techos_db;

INSERT IGNORE INTO clientes (id, nome, documento, telefone, email) VALUES
(1, 'Escola Técnica Belo Jardim', '12.345.678/0001-90', '(81) 99999-1111', 'ti@escolabj.edu.br'),
(2, 'Comércio Central Ltda', '98.765.432/0001-10', '(81) 98888-2222', 'contato@comerciocentral.com'),
(3, 'Auto Elétrica Silva Ltda', '11.222.333/0001-44', '(81) 99811-2233', 'contato@autoeletricasilva.com.br');

INSERT IGNORE INTO equipamentos (id, cliente_id, tipo, marca_modelo, numero_serie) VALUES
(1, 1, 'Portátil', 'Dell Inspiron 15 3520', 'DL-998877'),
(2, 2, 'Impressora Multifuncional', 'HP LaserJet Pro M428fdw', 'HP-445566'),
(3, 3, 'Computador de Secretária', 'Lenovo ThinkCentre M720', 'LN-112233');

INSERT IGNORE INTO ordens_servico (id, cliente_id, equipamento_id, tecnico_id, descricao_problema, status) VALUES
(1, 1, 1, NULL, 'Não liga após oscilação de energia; verificar fonte e placa-mãe.', 'aberta'),
(2, 2, 2, NULL, 'Atolamento constante de papel na bandeja principal e falha no fusor.', 'em_andamento'),
(3, 3, 3, NULL, 'Substituição de disco por SSD NVMe e reinstalação do sistema.', 'concluida');