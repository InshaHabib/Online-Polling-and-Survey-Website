const mongoose = require('mongoose');
const mongo_url=process.env.MONGO_CONN;
mongoose.connect(mongo_url)
.then(()=>{
    console.log('MongoDB conected');
}) .catch((err)=>{
    console.log('MongoDB conection Error',err);
})