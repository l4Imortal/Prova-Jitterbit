# Jitterbit - Desafio API de Pedidos

## 📌 Descrição

Este projeto consiste em uma **API REST** para gerenciamento de pedidos.
A API permite **criar pedidos e consultar pedidos existentes**, armazenando os dados em um banco **PostgreSQL**.

O projeto foi desenvolvido utilizando **Node.js**, **Express** e **PostgreSQL**.

---

## 🚀 Tecnologias utilizadas

* Node.js
* Express
* PostgreSQL
* pg (node-postgres)

---

## 📂 Estrutura do Projeto

```
Jitterbit - Desafio
│
├── server.js
├── package.json
├── config
│   └── db.js
├── controllers
│   └── orderController.js
├── routes
│   └── orderRoutes.js
```

---

## ⚙️ Configuração do Banco de Dados

Crie as tabelas no PostgreSQL utilizando o seguinte SQL:

```sql
CREATE TABLE "Order" (
orderId VARCHAR PRIMARY KEY,
value NUMERIC,
creationDate TIMESTAMP
);

CREATE TABLE Items (
orderId VARCHAR,
productId INTEGER,
quantity INTEGER,
price NUMERIC
);
```

---

## ▶️ Como rodar o projeto

1️⃣ Instalar as dependências

```
npm install
```

2️⃣ Iniciar o servidor

```
node server.js
```

O servidor será iniciado em:

```
http://localhost:3000
```

---

## 📡 Endpoints da API

### Criar Pedido

POST

```
http://localhost:3000/order
```

Exemplo de requisição:

```json
{
 "numeroPedido": "teste123",
 "valorTotal": 10000,
 "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
 "items": [
  {
   "idItem": "2434",
   "quantidadeItem": 1,
   "valorItem": 1000
  }
 ]
}
```

Resposta esperada:

```
{
 "message": "Pedido criado com sucesso"
}
```

---

### Listar Pedidos

GET

```
http://localhost:3000/order
```

Resposta exemplo:

```json
[
 {
  "orderid": "teste123",
  "value": "10000",
  "creationdate": "2023-07-19T15:24:11.529Z"
 }
]
```

---

## 👨‍💻 Autor

Projeto desenvolvido como parte do **Desafio Técnico Jitterbit**.
