exports.notFound = (req, res, next) => {
    res.status(404).render('Not', {
        pageTitle: 'Page not Found',
        isLoggedIn: req.isLoggedIn,
        user: req.session.user
    });
};