const db = require("../config/database");

// Criar pedido
exports.createOrder = async (req, res) => {
  try {

    const { numeroPedido, valorTotal, dataCriacao, items } = req.body;

    // Mapping
    const orderId = numeroPedido;
    const value = valorTotal;
    const creationDate = dataCriacao;

    await db.query(
      'INSERT INTO "Order"(orderId,value,creationDate) VALUES ($1,$2,$3)',
      [orderId, value, creationDate]
    );

    for (let item of items) {

      const productId = parseInt(item.idItem);
      const quantity = item.quantidadeItem;
      const price = item.valorItem;

      await db.query(
        "INSERT INTO Items(orderId,productId,quantity,price) VALUES ($1,$2,$3,$4)",
        [orderId, productId, quantity, price]
      );
    }

    res.status(201).json({
      message: "Pedido criado com sucesso"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

// Buscar pedido
exports.getOrder = async (req, res) => {

  try {

    const orderId = req.params.id;

    const order = await db.query(
      'SELECT * FROM "Order" WHERE orderId=$1',
      [orderId]
    );

    const items = await db.query(
      "SELECT * FROM Items WHERE orderId=$1",
      [orderId]
    );

    res.json({
      order: order.rows,
      items: items.rows
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

// Listar pedidos
exports.listOrders = async (req, res) => {

  try {

    const orders = await db.query('SELECT * FROM "Order"');

    res.json(orders.rows);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

// Atualizar pedido
exports.updateOrder = async (req, res) => {

  try {

    const orderId = req.params.id;
    const { value } = req.body;

    await db.query(
      'UPDATE "Order" SET value=$1 WHERE orderId=$2',
      [value, orderId]
    );

    res.json({
      message: "Pedido atualizado"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

// Deletar pedido
exports.deleteOrder = async (req, res) => {

  try {

    const orderId = req.params.id;

    await db.query("DELETE FROM Items WHERE orderId=$1", [orderId]);
    await db.query('DELETE FROM "Order" WHERE orderId=$1', [orderId]);

    res.json({
      message: "Pedido deletado"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};