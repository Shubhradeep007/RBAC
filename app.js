require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();

// View engine
app.set('view engine', 'ejs');
app.set('views', './views');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// DB
const connectDB = require('./app/config/dbcofing');
connectDB();

// API Routes
const empRoutes = require('./app/routes/emp.routes');
app.use('/emp', empRoutes);

const recordRoutes = require('./app/routes/record.routes');
app.use('/records', recordRoutes);

// View Routes (EJS pages)
const viewRoutes = require('./app/routes/view.routes');
app.use('/', viewRoutes);

const port = 5000;
app.listen(port, (err) => {
    if (err) {
        console.error('Error starting server:', err);
    } else {
        console.log(`Server is running on port ${port}`);
        console.log(`Open: http://localhost:${port}`);
    }
});