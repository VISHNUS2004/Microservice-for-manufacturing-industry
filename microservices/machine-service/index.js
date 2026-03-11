const express = require('express');

const app = express();
app.use(express.json());

const machines = [
    { id: 1, name: 'CNC-100', status: 'Running', maintenanceDue: '2026-04-01' },
    { id: 2, name: 'Press-42', status: 'Idle', maintenanceDue: '2026-03-20' }
];

app.get('/machines', (req, res) => {
    res.json(machines);
});

app.get('/machines/:id', (req, res) => {
    const machine = machines.find(m => m.id === parseInt(req.params.id, 10));
    if (!machine) {
        return res.status(404).json({ message: 'Machine not found' });
    }
    res.json(machine);
});

app.listen(5102, () => {
    console.log('Machine service running @ port 5102');
});
