const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors');

const app = express();
dotenv.config();

const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/menus', require('./routes/menus.routes'));
app.use('/api/orders', require('./routes/orders.routes'));
app.use('/api/tables', require('./routes/table.routes'));
app.use('/api/inventory', require('./routes/inventory.routes'));


app.listen(port, () => {
    console.log(`Server is running on PORT ${port}`)
});


