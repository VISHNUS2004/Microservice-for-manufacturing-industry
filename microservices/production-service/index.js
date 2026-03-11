const express = require('express');

const app = express();
app.use(express.json());

const productionLines = [
    { id: 1, line: 'Assembly-A', shift: 'Morning', outputPerDay: 120 },
    { id: 2, line: 'Assembly-B', shift: 'Evening', outputPerDay: 95 }
];

app.get('/production-lines', (req, res) => {
    res.json(productionLines);
});

app.get('/production-lines/:id', (req, res) => {
    const line = productionLines.find(l => l.id === parseInt(req.params.id, 10));
    if (!line) {
        return res.status(404).json({ message: 'Production line not found' });
    }
    res.json(line);
});

app.listen(5101, () => {
    console.log('Production service running @ port 5101');
});
