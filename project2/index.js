const addStudent = require("../project2/modules/addStudent");
const calculateAvrage = require("../project2/modules/calculateAverage");
const filterPassed = require("../project2/modules/filterPassed");
const listStudents = require("../project2/modules/listStudents");

addStudent("youssef" , [70 , 80 , 90]);
calculateAvrage([55, 23, 5]);
console.log("filtered student")
console.log(filterPassed());
console.log("========================================")
console.log("all students");
listStudents();
