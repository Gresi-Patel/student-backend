import express from 'express';
import {
  addStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} from '../controllers/student.controller.js';

const router = express.Router();

router.post('/', addStudent);
router.get('/', getStudents);

router.get('/:id', getStudentById);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);


// router.route('/')
//   .get(getStudents)
//   .post(addStudent);

// router.route('/:id')
//   .get(getStudentById)
//   .put(updateStudent)
//   .delete(deleteStudent);

export default router;