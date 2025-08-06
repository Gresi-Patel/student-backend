import mongoose from 'mongoose';
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
         type: String,
          required: true,
           unique: true 
        },
    phone: {
         type: String,
          required: true 
        },
    course: { 
        type: String, 
        required: true
     },
    dob: {
         type: Date, 
         required: true
         },
});
export default mongoose.model('Student', studentSchema);