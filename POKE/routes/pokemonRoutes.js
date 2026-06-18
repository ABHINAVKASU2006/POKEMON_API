const router = require("express").Router();


const upload = require("../middleware/upload");

const auth = require("../middleware/auth");


const {

  addPokemon,
  getAllPokemon,
  getPokemonById,
  updatePokemon,
  deletePokemon

} = require("../controllers/pokemonController");



router.post(
  "/",
  auth,
  upload.single("image"),
  addPokemon
);



router.get(
  "/",
  auth,
  getAllPokemon
);



router.get(
  "/:id",
  auth,
  getPokemonById
);



router.put(
  "/:id",
  auth,
  updatePokemon
);



router.delete(
  "/:id",
  auth,
  deletePokemon
);



module.exports = router;