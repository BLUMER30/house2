const express = require ('express');
const path = require ('path');
const itemsData = require('./items.json');
const cors = require ('cors');

const app = express();
app.use(cors());


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});


app.get('/api/items', (req, res) => {

    res.json(itemsData);
});

app.listen(8080, () => {
    console.log(`Listening  to sherriffdeen on port 8080`);
});