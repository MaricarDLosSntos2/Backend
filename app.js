import express from 'express';
import 'dotenv/config.js';
import bookRoutes from './routers/BookRouters.js';
import studentRoutes from './routers/StudentRouters.js';


const app = express();

app.use(express.json());
try{
app.listen (process.env.PORT || 3000, () => {
    console.log ('Listening to port ${process.env.PORT || 3000}...');
     
});

}catch(e) {
    console.log(e); 

}

app.use('/book', bookRoutes);
app.use('/student', studentRoutes);