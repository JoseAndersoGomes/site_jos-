create database basquete;
use basquete;	




CREATE TABLE usuario (
	id INT PRIMARY KEY AUTO_INCREMENT,
	nome VARCHAR(50),
	email VARCHAR(50),
	senha VARCHAR(50)
);


insert into usuario (nome,email,senha) values
('jose', 'jose', 'p');
select * from usuario;



create table times(
id int primary key auto_increment,
nome varchar(45));

	select * from times ;
insert into  times (nome) values('jose');


insert into  times (nome) values('raphael');


SELECT COUNT(times.nome) 
FROM times
group by times.nome;
truncate table times;



create table votos(
id int primary key auto_increment,
fk_time int,
constraint fk_time foreign key (fk_time) references times(id),
fk_usuario int,
constraint fk_usuario foreign key (fk_usuario) references usuario(id)
);

select * from times;