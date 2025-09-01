const express = require('express');
const router = express.Router();
const receitaController = require('./controllers/receita');

// rota inicial com lista de endpoints
router.get('/', (req, res) => {
  res.json({
    message: 'Bem-vindo à API!',
    receitas: '/api/receitas'
  });
});

// rotas de receitas
router.get('/receitas', receitaController.getAll);
router.get('/receitas/:id', receitaController.getById);
router.post('/receitas', receitaController.post);
router.put('/receitas/:id', receitaController.updateById);
router.delete('/receitas/:id', receitaController.deleteById);

module.exports = router;
