import express from 'express';
import * as StudentController from '../controllers/StudentController.js';
const studentRouters = express.Router();

studentRouters.get('/all', StudentController.fetchStudents);
studentRouters.post('/new', StudentController.createStudent);
studentRouters.put('/edit/:studentId', StudentController.editStudent);
studentRouters.delete('/delete/:studentId', StudentController.deleteStudent);

export default studentRouters;
