const express = require('express');

const storeRouter = express.Router();
// const { homes } = require('./hostRouter');
const storeController = require("../Controller/storeController");

storeRouter.get('/', storeController.getIndex);
storeRouter.get('/home-list', storeController.getHome);
storeRouter.get('/favourite-list', storeController.getFavourite);
storeRouter.post('/favourite-list', storeController.postAddToFavourite);
storeRouter.post('/remove-favourite', storeController.postRemoveFavourite);
storeRouter.get('/bookings', storeController.getBookings);
storeRouter.get('/rules/:homeId', storeController.getHouseRules);
storeRouter.get('/:homeId', storeController.getHomeDetails);

module.exports = storeRouter;