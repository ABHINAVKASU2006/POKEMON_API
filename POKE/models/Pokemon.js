const mongoose = require("mongoose");

const pokemonSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    type: {
        type: String,
        required: true
    },

    height: Number,

    weight: Number,

    abilities: [String],

    image: {
        type: String
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

},
    {
        timestamps: true
    })


module.exports = mongoose.model("Pokemon", pokemonSchema);