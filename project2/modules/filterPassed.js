const students = require("../data/students");
const calculateAvrage = require("./calculateAverage");

function filterPassed()
{
    let passed = [];
    for(let i = 0 ; i < students.length ; i++)
    {
        if(calculateAvrage(students[i].grade) >= 60)
        {
            passed.push(students[i]);
            students[i].status = "PASS" ;
        }
        else
        {
            students[i].status = "FAIL";
        }
    }
    return passed;
}

module.exports = filterPassed;