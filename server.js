require('dotenv').config()

const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);


const app = require('./src/app');
const connectToDb = require('./src/config/database')

connectToDb()

app.listen(3000, () => {
    console.log("server is running on port 3000")
})