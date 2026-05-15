let students = [];

// GET students
const getStudents = (req, res) => {
  res.json(students);
};

// ADD student
const addStudent = (req, res) => {

  const student = req.body;

  students.push(student);

  res.json({
    message: "Student added successfully",
    students: students
  });
};

module.exports = {
  getStudents,
  addStudent
};