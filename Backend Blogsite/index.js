import express from 'express';
const app = express();
import router from './routes/app.routes.js';
import 'dotenv/config';
import mongoose from 'mongoose';
mongoose.connect(process.env.URI).then( () => {
    console.log('Connected to MongoDB');
}).catch(error => console.error('Error Connecting to MongoDB: ',error)); 


//middleware - very important to read req.body, spent hours troubleshooting this:
//Without `express.json()`, `req.body` is undefined.
app.use(express.json());

app.use('/',router);


app.listen(3000,()=>{
    console.log('Listening on port 3000')
})