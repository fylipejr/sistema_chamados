CREATE TABLE chamado (
id_chamada serial PRIMARY KEY,
nome_responsavel varchar (255),
email varchar (255),
senha varchar (255),
criado_em timestamp default current,
titulo varchar (255),
descricao text
);