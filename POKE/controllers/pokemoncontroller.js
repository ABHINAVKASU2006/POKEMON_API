const Pokemon = require("../models/Pokemon");
const cloudinary = require("cloudinary").v2;


cloudinary.config({

    cloud_name: "dnsd3kyhr",

    api_key: "734116857213249",

    api_secret: "wUjlWhc6oUQEYNKd-moMfuYX2EU"

})





// CREATE

exports.addPokemon = async (req, res) => {


    try {


        const result = await cloudinary.uploader.upload(

            req.file.path,

            {
                folder: "pokemon"
            }

        )




        const pokemon = await Pokemon.create({

            name: req.body.name,

            type: req.body.type,

            height: req.body.height,

            weight: req.body.weight,


            abilities: req.body.abilities.split(","),


            image: result.secure_url,


            createdBy: req.userId

        })



        res.status(201).json({

            message: "Pokemon added",

            pokemon

        })



    } catch (err) {

        res.status(500).json({
            message: err.message
        })

    }


}






// GET ALL


exports.getAllPokemon = async (req, res) => {


    try {


        const pokemon = await Pokemon.find()
            .populate("createdBy", "username email")


        res.json({

            pokemon

        })


    } catch (err) {

        res.status(500).json({
            message: err.message
        })

    }

}





// GET BY ID


exports.getPokemonById = async (req, res) => {


    try {


        const pokemon =
            await Pokemon.findById(req.params.id)


        res.json({
            pokemon
        })


    } catch (err) {

        res.status(500).json({
            message: err.message
        })

    }

}






// UPDATE


exports.updatePokemon = async (req, res) => {


    try {


        const pokemon =
            await Pokemon.findByIdAndUpdate(

                req.params.id,

                req.body,

                {
                    new: true
                }

            )



        res.json({

            message: "updated",

            pokemon

        })


    } catch (err) {

        res.status(500).json({
            message: err.message
        })

    }


}






// DELETE


exports.deletePokemon = async (req, res) => {


    try {


        await Pokemon.findByIdAndDelete(
            req.params.id
        )


        res.json({

            message: "Pokemon deleted"

        })


    } catch (err) {

        res.status(500).json({
            message: err.message
        })

    }


}