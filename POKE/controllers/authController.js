const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");



exports.register = async (req, res) => {

    try {

        const hashPassword = await bcrypt.hash(req.body.password, 10);


        const user = await User.create({

            username: req.body.username,

            email: req.body.email,

            password: hashPassword

        })


        res.json({
            message: "register success",
            user
        })


    } catch (err) {

        res.status(500).json({
            message: err.message
        })

    }

}






exports.login = async (req, res) => {

    try {


        const user = await User.findOne({
            email: req.body.email
        })


        if (!user)
            return res.json({
                message: "user not found"
            })



        const check = await bcrypt.compare(
            req.body.password,
            user.password
        )



        if (!check)
            return res.json({
                message: "wrong password"
            })



        const token = jwt.sign(
            {
                id: user._id
            },
            "secretkey",
            {
                expiresIn: "1d"
            }
        )



        res.json({

            message: "login success",

            token

        })


    } catch (err) {

        res.status(500).json({
            message: err.message
        })

    }

}