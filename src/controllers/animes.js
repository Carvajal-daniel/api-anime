const { Animes } = require('../models');
const redis = require("../config/redis")

async function createAnime(req, res) {
    const anime = req.body;

    if(req.user.role !== 'admin'){
        return res.status(403).send({
            error: 'Não autorizado'
        })
    }

    try {
        const animeCreated = await Animes.create(anime);
        res.status(201).send(animeCreated);
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
}

async function getAnimes(req, res) {
    try {
        const cachedAnimes = await redis.get('animes')

        if(cachedAnimes){
            return res.send(JSON.parse(cachedAnimes))
        }

        const animes = await Animes.findAll();

        await redis.set('animes', JSON.stringify(animes), {EX: 60})

        return res.send(animes)
    } catch (error) {
        return res.status(500).send({
            error: error.message
        })
    }
}

module.exports = {
    createAnime,
    getAnimes
}