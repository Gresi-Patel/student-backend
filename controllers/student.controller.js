import Student from '../models/student.model.js';

export const addStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json(student);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

export const getStudents = async (req, res) => {
    const { name, course } = req.query;
    const query = {};
    if (name) query.name = { $regex: name, $options: 'i' };
    if (course) query.course = course;
    const students = await Student.find(query);
    res.json(students);
};

export const getStudentById = async (req, res) => {
    const student = await Student.findById(req.params.id);
    if (!student) {
        return res.status(404).json({ error: 'Not found' });
    }
    res.json(student);
};

export const updateStudent = async (req, res) => {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!student){
         return res.status(404).json({ error: 'Not found' });
    }
    res.json(student);
};

export const deleteStudent = async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: 'Student deleted' });
};
