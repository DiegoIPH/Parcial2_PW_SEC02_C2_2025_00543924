const express = require('express');
const router = express.Router(); 
const accountController = require('../controllers/accountController');

router.get('/cuentas', (req, res, next) => {
    if (Object.keys(req.query).length > 0) {
        accountController.getAccountsByQuery(req, res);
    } else {
        accountController.getAllAccounts(req, res);
    }
});

router.get('/cuenta/:id', accountController.getAccountById); 

router.get('/cuentasBalance', accountController.getTotalActiveBalance); 

module.exports = router; 
