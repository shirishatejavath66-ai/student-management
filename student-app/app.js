const express = require('express');

const app = express();

// Middleware
app.use(express.json());

// Student Data
const students = [
  {
    id: 1,
    name: "Siri",
    age: 25
  },
  {
    id: 2,
    name: "Ravi",
    age: 22
  }
];

// Home Route
app.get('/', (req, res) => {
  res.send("Student API Running");
});

// GET Students
app.get('/students', (req, res) => {

  res.json(students);

});

// POST Student
app.post('/students', (req, res) => {

  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    age: req.body.age
  };

  students.push(newStudent);

  res.json({
    message: "Student added successfully",
    students: students
  });

});

// PUT Student
app.put('/students/:id', (req, res) => {

  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if(student){

    student.name = req.body.name;
    student.age = req.body.age;

    res.json({
      message: "Student updated successfully",
      student: student
    });

  } else {

    res.status(404).json({
      message: "Student not found"
    });

  }

});

//delete student

// DELETE Student
app.delete('/students/:id', (req, res) => {

  const id = parseInt(req.params.id);

  const studentIndex = students.findIndex(s => s.id === id);

  if(studentIndex !== -1){

    students.splice(studentIndex, 1);

    res.json({
      message: "Student deleted successfully",
      students: students
    });

  } else {

    res.status(404).json({
      message: "Student not found"
    });

  }

});

// Start Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});