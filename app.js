const express = require('express');
const bodyParser = require('body-parser');
const lambdaRoutes = require('./routes/lambda');

const app = express();
const PORT = 5000;

app.use(bodyParser.json());
app.use(express.static('../frontend'));

app.use('/api/lambda', lambdaRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});