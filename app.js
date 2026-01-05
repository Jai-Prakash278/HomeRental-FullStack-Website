//Core Modules
const path = require('path');
const rootDir = require('./utils/pathUtils');

//External Modules
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const mongoDBStore = require('connect-mongodb-session')(session);
const mongoUrl =
    "mongodb+srv://Jai_Rajput:Jaiprakash%4079032@cluster1.aljydas.mongodb.net/homerental?retryWrites=true&w=majority";

//Internal Modules
const hostRouter = require('./Routes/hostRouter');
const storeRouter = require('./Routes/storeRouter');
const authRouter = require('./Routes/authRouter');
const { notFound } = require("./Controller/notFoundController");

const app = express();

app.set("view engine", "ejs");
app.set('views', 'views');

const sessionStore = new mongoDBStore({
    uri: mongoUrl,
    collection: 'sessions'
})


app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(rootDir, 'uploads')));
app.use('/host/uploads', express.static(path.join(rootDir, 'uploads')));
app.use('/store/uploads', express.static(path.join(rootDir, 'uploads')));



app.use(session({
    secret: "Session Secret",
    resave: false,
    saveUninitialized: true,
    store: sessionStore
}))

app.use((req, res, next) => {
    res.locals.isLoggedIn = req.session.isLoggedIn || false;
    res.locals.user = req.session.user || null;
    req.isLoggedIn = req.session.isLoggedIn || false;
    next();
});


app.use('/store', storeRouter);
app.use("/host", (req, res, next) => {
    if (req.isLoggedIn) {
        next();
    } else {
        res.redirect('/auth/login')
    }
});
app.use("/host", hostRouter);
app.use("/auth", authRouter);

app.use(notFound);

const PORT = 4800;

mongoose.connect(mongoUrl).then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}/store`);
    });
}).catch(err => {
    console.log("Error while connecting to Mongo", err);
});