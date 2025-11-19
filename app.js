import express from 'express';
import 'dotenv/config.js';
import studentRoutes from "./routers/StudentRouters.js";
import bookRouters from './routers/BookRouters.js';
import UserRoutes from "./routers/UserRoutes.js";
import cors from "cors";

const app = express();

//middleware
app.use(express.json())
app.use(cors());

app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

app.use('/student', studentRoutes);
app.use('/book', bookRouters);
app.use('/user', UserRoutes)

try{
  app.listen(process.env.PORT || 3000, () => {
    console.log('listening to port ${process.env.PORT || 3000}...');
  })
}catch(error){
   console.log(error);
}