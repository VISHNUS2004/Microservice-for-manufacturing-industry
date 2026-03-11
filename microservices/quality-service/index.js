const express = require('express');

const app = express();
app.use(express.json());

const inspections = [
    { id: 1, batchCode: 'B-1001', defectRate: 1.8, status: 'Approved' },
    { id: 2, batchCode: 'B-1002', defectRate: 4.6, status: 'Rework' }
];

app.get('/inspections', (req, res) => {
    res.json(inspections);
});

app.get('/inspections/:id', (req, res) => {
    const inspection = inspections.find(i => i.id === parseInt(req.params.id, 10));
    if (!inspection) {
        return res.status(404).json({ message: 'Inspection record not found' });
    }
    res.json(inspection);
});

app.listen(5103, () => {
    console.log('Quality service running @ port 5103');
});
