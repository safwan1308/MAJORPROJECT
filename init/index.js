const mongoose = require("mongoose");

const initdata = require("./data.js");

const Listing = require("../models/listing.js");

const MONGO_URL= "mongodb://127.0.0.1:27017/wanderlust";

main()

.then(()=>{
 console.log("connected to DB");

})

.catch((err) => {

console.log(err);

});

async function main() {

 await mongoose.connect(MONGO_URL);

}

const initDB = async () => {

await Listing.deleteMany({});
initdata.data = initdata.data.map((obj) => ({ ...obj,owner:"6ac05dc0cf2d6b345a8ed906"}));
 await Listing.insertMany(initdata.data);

console.log("data was initialized");

};

initDB();