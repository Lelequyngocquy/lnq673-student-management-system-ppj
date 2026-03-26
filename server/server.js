const express = require('express');
const db = require('./models');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const port = 5000;

//Routes
const Manage = require('./routes/Manage');
app.use('/students', Manage);

db.sequelize.sync().then(()=>{
    app.listen(port,()=>{
        console.log(`Server running on port ${port}`)
    })
})