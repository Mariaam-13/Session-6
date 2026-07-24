const students = require("../data/students");

function addStudent(sname , sgrade)
{
    const newstudent ={

        name: sname, 
        grade: sgrade,
        status: "undifned"
    }
    students.push(newstudent);
}
module.exports = addStudent;