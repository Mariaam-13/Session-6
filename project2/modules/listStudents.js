const students = require("../data/students");

function listStudents()
{
    if(students.length == 0)
    {
        console.log("there is no students");
    }


    for(let student of students)
    {
        console.log(student);

    }
}
module.exports = listStudents ;