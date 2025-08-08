create database api_basica; 
use api_basica; 

create table usuarios ( 
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL
); 

create table produtos ( 
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL
);  

insert into usuarios (nome,email) 
VALUES ('Marcos Vinícius', 'marcos.univap77@gmail.com');

insert into produtos (nome,preco)
VALUES ('Teclado' , 149.90); 

select * from usuarios;
select * from produtos;
