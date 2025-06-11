const map = new Map()

function setUser(uid, user){
    map.set(uid, user)
}

function getUser(id){
    return map.get(id)
}

module.exports = { setUser, getUser }