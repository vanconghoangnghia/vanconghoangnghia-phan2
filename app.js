// app.js
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const authRoutes = require('./routes/auth'); // file auth.js bạn đã viết

const app = express();

// --------------------
// MongoDB connection
// --------------------
mongoose.connect('mongodb://localhost:27017/simple-auth', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// --------------------
// Middleware
// --------------------

// Parse JSON body
app.use(express.json());

// Parse URL-encoded body (nếu bạn dùng form-data)
app.use(express.urlencoded({ extended: true }));

// Session setup
app.use(session({
    secret: 'mysecretkey',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: 'mongodb://localhost:27017/simple-auth' }),
    cookie: { maxAge: 1000 * 60 * 60 } // 1 hour
}));

// --------------------
// Routes
// --------------------
app.use('/auth', authRoutes);

// --------------------
// Default route
// --------------------
app.get('/', (req, res) => {
    res.send('Welcome to Simple Auth API');
});

// --------------------
// Start server
// --------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
