const mongoose = require("mongoose");
const MONGODB_URI = "mongodb://sujanst:sujanvyshali0805@ac-8mpmgco-shard-00-00.j63cksc.mongodb.net:27017,ac-8mpmgco-shard-00-01.j63cksc.mongodb.net:27017,ac-8mpmgco-shard-00-02.j63cksc.mongodb.net:27017/?ssl=true&replicaSet=atlas-2f16m0-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("Successfully connected with direct URI");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Direct connection failed:", err.message);
    process.exit(1);
  });
