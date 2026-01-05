const Home = require('../models/homeModel');
const fs = require('fs');

/* ADD HOME PAGE */
exports.getAddHome = (req, res, next) => {
    res.render('host/edit-home', {
        pageTitle: 'Add Home',
        editing: false,
        isLoggedIn: req.isLoggedIn,
        user: req.session.user
    });
};

/* EDIT HOME PAGE */
exports.getEditHome = (req, res, next) => {
    const homeId = req.params.homeId;
    const editing = req.query.editing === 'true';

    if (!editing) {
        return res.redirect('/host/hostHome-list');
    }

    Home.findById(homeId)
        .then(home => {
            if (!home) {
                return res.redirect('/host/hostHome-list');
            }

            res.render('host/edit-home', {
                pageTitle: 'Edit Your Home',
                editing: true,
                isLoggedIn: req.isLoggedIn,
                home,
                user: req.session.user
            });
        })
        .catch(err => {
            console.log(err);
            res.redirect('/host/hostHome-list');
        });
};

/* HOST HOME LIST */
exports.getHostHomeList = (req, res, next) => {
    Home.find()
        .then(homes => {
            res.render('host/hostHomes-list', {
                pageTitle: 'Home List',
                isLoggedIn: req.isLoggedIn,
                homes,
                user: req.session.user
            });
        })
        .catch(err => {
            console.log(err);
            res.redirect('/');
        });
};

/* ADD HOME (POST) */
exports.postAddHome = (req, res, next) => {
    const { houseName, location, price, rating, description } = req.body;

    if (!req.file) {
        return res.status(400).send('No image file uploaded.');
    }

    const imageUrl = req.file ? req.file.path : null;

    const home = new Home({
        houseName,
        location,
        price,
        rating,
        imageUrl,
        description
    });

    home.save()
        .then(() => res.redirect('/host/hostHome-list'))
        .catch(err => console.log(err));
};


/* EDIT HOME (POST) */
exports.postEditHome = (req, res, next) => {
    const { _id, houseName, location, price, rating, description } = req.body;

    Home.findById(_id)
        .then(home => {
            home.houseName = houseName;
            home.location = location;
            home.price = price;
            home.rating = rating;
            home.description = description;

            // ✅ Only update image if new one uploaded
            if (req.file) {
                // Delete the old image file
                fs.unlink(home.imageUrl, (err) => {
                    if (err) {
                        console.log('Error deleting old image file:', err);
                    }
                });
                home.imageUrl = req.file.path;
            }

            return home.save();
        })
        .then(() => res.redirect('/host/hostHome-list'))
        .catch(err => console.log(err));
};


/* DELETE HOME */
exports.postDeleteHome = (req, res, next) => {
    const homeId = req.params.homeId;

    Home.findByIdAndDelete(homeId)
        .then(() => res.redirect('/host/hostHome-list'))
        .catch(err => {
            console.log('Error while deleting home:', err);
            res.redirect('/host/hostHome-list');
        });
};
