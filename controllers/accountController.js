const accounts = require('../data'); 

const parseBalance = (balanceStr) => {
    return parseFloat(balanceStr.replace('$', '').replace(/,/g, ''));
};

exports.getAllAccounts = (req, res) => {
    try {
        const response = {
            count: accounts.length, 
            data: accounts         
        };
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ message: 'Error al recuperar las cuentas.', error: error.message });
    }
};

exports.getAccountById = (req, res) => {
    const accountId = req.params.id; 
    const account = accounts.find(acc => acc._id === accountId);

    if (account) {
        res.status(200).json({
            finded: true, 
            account: account 
        });
    } else {
        res.status(404).json({
            finded: false, 
            account: {}
        });
    }
};

exports.getAccountsByQuery = (req, res) => {
    const query = req.query;
    const queryKeys = Object.keys(query);

    if (queryKeys.length !== 1) {
        return res.status(400).json({ finded: false, message: 'Se espera un solo parámetro (id, client o gender).' });
    }

    const key = queryKeys[0];
    const value = query[key];
    let foundAccounts = [];

    if (key === 'id') {
        foundAccounts = accounts.filter(acc => acc._id === value);
    } else if (key === 'client') {
        foundAccounts = accounts.filter(acc => acc.client.toLowerCase().includes(value.toLowerCase()));
    } else if (key === 'gender') {
        foundAccounts = accounts.filter(acc => acc.gender.toLowerCase() === value.toLowerCase());
    } else {
        return res.status(400).json({ finded: false, message: 'Parámetro de consulta no válido.' });
    }

    if (foundAccounts.length === 0) {
        return res.status(404).json({ finded: false, data: [] });
    } 

    if (foundAccounts.length === 1) {
        res.status(200).json({
            finded: true,
            account: foundAccounts[0] 
        });
    } else {
        res.status(200).json({
            finded: true,
            data: foundAccounts 
        });
    }
};

exports.getTotalActiveBalance = (req, res) => {
    const activeAccounts = accounts.filter(acc => acc.isActive === true); 

    if (activeAccounts.length === 0) {
        return res.status(404).json({
            status: false, 
            accountBalance: 0
        });
    }

    const totalBalance = activeAccounts.reduce((sum, account) => {
        return sum + parseBalance(account.balance);
    }, 0);

    res.status(200).json({
        status: true,
        accountBalance: totalBalance.toFixed(2) 
    });
};