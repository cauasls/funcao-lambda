const express = require('express');
const router = express.Router();

// Função lambda simples
const lambdaFunction = (input) => {
    if (input) {
        return `Hello, ${input}! This is your lambda function response.`;
    }
    return 'Função Lambda executada com sucesso!';
};


// Rota para GET (botão)
router.get('/', (req, res) => {
    res.json({ mensagem: lambdaFunction(), data: new Date().toISOString() });
});

// Rota para POST (formulário)
router.post('/', (req, res) => {
    const input = req.body.value;
    const result = lambdaFunction(input);
    res.json({ result });
});

module.exports = router;