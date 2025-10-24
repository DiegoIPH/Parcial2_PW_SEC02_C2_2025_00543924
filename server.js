const express = require('express');
const accountRoutes = require('./routes/accountRoutes');

const app = express();
const PORT = 3130; 

app.use(express.json()); 

app.use('/', accountRoutes); 

app.listen(PORT, () => {
    console.log(`Servidor de Backend corriendo en el puerto ${PORT}`);
    console.log(`[Requerimiento] Aplicación funcionando en el puerto -> ${PORT}`);
});