const User = require('../models/userModel');
const Home = require('../models/homeModel');
const path = require('path');
const rootDir = require('../utils/pathUtils');

/* HOME PAGE */
exports.getIndex = (req, res, next) => {
    Home.find()
        .then(homes => {
            res.render('store/index', {
                pageTitle: 'Home Page',
                isLoggedIn: req.isLoggedIn,
                homes,
                user: req.session.user
            });
        })
        .catch(err => console.log(err));
};

/* HOME LIST */
exports.getHome = (req, res, next) => {
    Home.find()
        .then(homes => {
            res.render('store/home-list', {
                pageTitle: 'Home List',
                isLoggedIn: req.isLoggedIn,
                homes,
                user: req.session.user
            });
        })
        .catch(err => console.log(err));
};

/* FAVOURITE LIST (IMPORTANT FIX) */
exports.getFavourite = async (req, res, next) => {
    const userId = req.session.user._id;

    const favouriteHomes = await Home.find({
        favouriteUsers: userId
    });

    res.render('store/favourite-list', {
        pageTitle: 'Favourite Homes',
        isLoggedIn: req.isLoggedIn,
        favouriteHomes,
        user: req.session.user
    });
};




/* ADD TO FAVOURITE */
exports.postAddToFavourite = async (req, res, next) => {
    const homeId = req.body.id;
    const userId = req.session.user._id;

    const home = await Home.findById(homeId);

    const alreadyFavourited = home.favouriteUsers
        .some(id => id.toString() === userId.toString());

    if (!alreadyFavourited) {
        home.favouriteUsers.push(userId);
        await home.save();
    }

    res.redirect('/store/favourite-list');
};



/* REMOVE FROM FAVOURITE */
exports.postRemoveFavourite = async (req, res, next) => {
    const homeId = req.body._id;
    const userId = req.session.user._id;

    await Home.findByIdAndUpdate(homeId, {
        $pull: { favouriteUsers: userId }
    });

    res.redirect('/store/favourite-list');
};


/* BOOKINGS */
exports.getBookings = (req, res, next) => {
    res.render('store/bookings', {
        pageTitle: 'Your Bookings',
        isLoggedIn: req.isLoggedIn,
        user: req.session.user
    });
};

/* HOME DETAILS */
exports.getHomeDetails = (req, res, next) => {
    const homeId = req.params.homeId;

    Home.findById(homeId)
        .then(home => {
            if (!home) {
                return res.redirect('/store/home-list');
            }

            res.render('store/home-detail', {
                pageTitle: 'Home Detail',
                isLoggedIn: req.isLoggedIn,
                home: home,
                user: req.session.user
            });
        })
        .catch(err => {
            console.log(err);
            res.redirect('/store/home-list');
        });
};


exports.getHouseRules = [(req, res, next) => {
    if (!req.session.isLoggedIn) {
        return res.redirect('/auth/login');
    }
    next();
},
(req, res, next) => {
    const homeId = req.params.homeId;
    const rulesFilename = `House Rules.pdf`;
    const filePath = path.join(rootDir, 'rules', rulesFilename);
    res.download(filePath, 'Rules.pdf');
}
]