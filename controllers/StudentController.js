import * as studentmodel from '../models/studentmodel.js';

export const fetchStudents = async (req, res) => {
    try {
        const Students = await studentmodel.getstudents();
        res.status(200).json({success: true, message: Students});
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false, 
            message: 'Internal Server Error'

        })
    }
};

export const createStudent = async (req, res) => {
    const { name, srcode, course } = req.body;
    try{ 
        const insertId = await studentmodel.insertStudent(name, srcode, course);
        res.status(201).json({ success: true, message : insertId})
    } catch (e){
        console.log(e)
        res.status(500).json({success : false, message : 'Internal Server Error'})
    }
}
export const editStudent= async (req, res) => {
    const { name, srcode, course } = req.body;
    const { studentId} = req.params;

    try{
        const updatedId = await studentmodel.updateStudent(name, srcode, course, studentId);
        res.status(200).json({ success: true, message: updatedId});
    }catch(e){
        console.log(e);
        res.status(500).json({ success: false, message: "Internal Server Error"});
    }
}

export const deleteStudent = async (req, res) => {
    const { studentId } = req.params;

    try{
        const deletedId = await studentmodel.deleteStudent(studentId);
        res.status(200).json({ success: true, message: deletedId});
    }catch(e){
        console.log(e);
        res.status(500).json({ success: false, message: "Internal Server Error"});
    }
}