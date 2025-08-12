function validateMessage(req, res, next) {
    const { content, groupId } = req.body;
    const user = req.user;

    if(!content || !groupId){
        return res.status(400).send({
            error: "Content e groupId são obrigatórios"
        })
    }

    if(typeof content !== "string" || typeof groupId !== "number"){
        return res.status(400).send({
            error: "Content e groupId devem ser strings e números respectivamente"
        })
    }

    req.body.senderId = user.id;
    next()
}

module.exports = {
    validateMessage
}