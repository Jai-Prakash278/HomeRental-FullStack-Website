const express = require('express');
const hostRouter = express.Router();
const homesController = require('../Controller/hostController');
const upload = require('../middleware/fileUpload');



hostRouter.get('/addhome', homesController.getAddHome);
hostRouter.get('/hostHome-list', homesController.getHostHomeList);
hostRouter.post('/addedhome', upload.single('imageUrl'), homesController.postAddHome);
hostRouter.get('/edit-home/:homeId', homesController.getEditHome);
hostRouter.post('/edit-home', upload.single('imageUrl'), homesController.postEditHome);
hostRouter.post('/delete-home/:homeId', homesController.postDeleteHome);

module.exports = hostRouter;