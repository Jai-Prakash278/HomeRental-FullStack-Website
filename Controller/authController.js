const { check, validationResult } = require('express-validator');
const User = require('../models/userModel');
const bcrypt = require('bcryptjs');

exports.getLogin = (req, res) => {
    res.render('auth/login', {
        pageTitle: 'Login Page',
        errors: [],
        oldInput: { email: '' },
        user: {}
    });
};

exports.postLogin = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
        return res.status(422).render('auth/login', {
            pageTitle: 'Login Page',
            errors: ['User not found.'],
            oldInput: { email },
            user: {}
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(422).render('auth/login', {
            pageTitle: 'Login Page',
            errors: ['Invalid password.'],
            oldInput: { email },
            user: {}
        });
    }

    req.session.isLoggedIn = true;
    req.session.user = user;
    await req.session.save();
    res.redirect('/store');
};

exports.postLogout = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/store');
    });
};

exports.getSignUp = (req, res) => {
    res.render('auth/signUp', {
        pageTitle: 'SignUp Page',
        errors: [],
        oldInput: {
            fname: '',
            lname: '',
            email: '',
            password: '',
            confirmPassword: '',
            userType: ''
        },
        user: {}
    });
};


exports.postSignUp = [

    check('fname')
        .trim()
        .isLength({ min: 2 })
        .withMessage('First Name must be at least 2 characters long')
        .matches(/^[A-Za-z]+$/)
        .withMessage('First Name must contain only letters'),

    check('lname')
        .trim()
        .isLength({ min: 2 })
        .withMessage('Last Name must be at least 2 characters long')
        .matches(/^[A-Za-z]+$/)
        .withMessage('Last Name must contain only letters'),

    check('email')
        .isEmail()
        .withMessage('Please enter a valid email address')
        .normalizeEmail(),

    check('password')
        .isLength({ min: 8 })
        .withMessage('Password must be at least 8 characters long')
        .matches(/[a-z]/)
        .withMessage('Password must contain at least one lowercase letter')
        .matches(/[A-Z]/)
        .withMessage('Password must contain at least one uppercase letter')
        .matches(/[0-9]/)
        .withMessage('Password must contain at least one number')
        .matches(/[@$!%*?&]/)
        .withMessage('Password must contain at least one special character'),

    check('confirmPassword')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('Password confirmation does not match password');
            }
            return true;
        }),

    check('userType')
        .notEmpty()
        .withMessage('User type is required')
        .isIn(['guest', 'host'])
        .withMessage('Invalid user type'),

    check('term')
        .equals('on')
        .withMessage('You must accept the terms and conditions'),

    (req, res) => {
        const errors = validationResult(req);
        const { fname, lname, email, password, userType } = req.body;

        if (!errors.isEmpty()) {
            return res.status(422).render('auth/signUp', {
                pageTitle: 'SignUp Page',
                errors: errors.array().map(err => err.msg),
                oldInput: req.body,
                user: {}
            });
        }

        bcrypt.hash(password, 10)
            .then(hashedPassword => {
                const user = new User({ fname, lname, email, password: hashedPassword, userType });
                return user.save()
            })
            .then(() => {
                res.redirect('/auth/login');
            })
            .catch(err => {
                return res.status(422).render('auth/signUp', {
                    pageTitle: 'SignUp Page',
                    errors: errors.array().map(err => err.msg),
                    oldInput: req.body,
                    user: {}
                });
            });
    }
];
