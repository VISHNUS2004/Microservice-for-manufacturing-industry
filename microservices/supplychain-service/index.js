const express = require('express');

const app = express();
app.use(express.json());

const suppliers = [
    { id: 1, name: 'SteelWorks Ltd', material: 'Steel', leadTimeDays: 7 },
    { id: 2, name: 'PolyFab Co', material: 'Polymer', leadTimeDays: 4 }
];

app.get('/suppliers', (req, res) => {
    res.json(suppliers);
});

app.get('/suppliers/:id', (req, res) => {
    const supplier = suppliers.find(s => s.id === parseInt(req.params.id, 10));
    if (!supplier) {
        return res.status(404).json({ message: 'Supplier not found' });
    }
    res.json(supplier);
});

app.listen(5104, () => {
    console.log('Supply chain service running @ port 5104');
});
