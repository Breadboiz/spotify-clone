'use strict';

const mongoose = require('mongoose');
const connectString = `mongodb://${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`;

class database{
    constructor(){   
        this.connect();
    }
    connect(type = 'mongodb'){
        console.log(connectString)
        mongoose.connect(connectString,{
            maxPoolSize: 100
        })
        .then(_=> {
            console.log(`connected to ${process.env.DB_NAME} database`);
        })
        .catch(err => console.log(err));
    }
    static getInstance(){
        if(!database.instance){
            database.instance = new database();
        }
        return database.instance;
    }
}
const instanceMongoDB = database.getInstance();
module.exports = instanceMongoDB;