const { Op } = require('sequelize')
const Source = require('../models').Source

function isAlwaysAllowedOrigin(origin) {
    return !origin
        || origin.includes('csail.mit.edu')
        || origin === 'https://127.0.0.1:8080'
        || origin === 'https://localhost:8080'
}

async function isAllowedSourceOrigin(origin) {
    const source = await Source.findOne({
        where: {
            [Op.or]: [
                { origin },
                { filepath: origin },
                { filepath: { [Op.like]: `${origin}/%` } }
            ]
        }
    })
    return Boolean(source)
}

function corsOrigin(origin, callback) {
    if (isAlwaysAllowedOrigin(origin)) {
        callback(null, true)
        return
    }

    isAllowedSourceOrigin(origin)
        .then(allowed => {
            if (allowed) {
                callback(null, true)
            } else {
                console.log(origin)
                callback(new Error('Not allowed by CORS'))
            }
        })
        .catch(error => {
            console.error(`CORS origin check failed for ${origin}:`, error)
            callback(new Error('Not allowed by CORS'))
        })
}

module.exports = corsOrigin
