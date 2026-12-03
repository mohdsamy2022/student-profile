//variables
const line = "===================================="; //cannot reassigned
let firstName = "Mohammad";
let lastName = "Samy";
let studentAge = 38;
let isEnrolled = true;
let graduationDate = null;
let unAssignedVar;
let identificationNumber = 123456789n;
let uniqueIdentifier = Symbol("identificationNumber");
let enrolledCourses = ["javaScript", "c#", "AgenticAi"];
let studentName = firstName +" "+ lastName;
let department = "software engineering";
let studentProfile = {
    uniqueIdentifier: uniqueIdentifier,
    identificationNumber: identificationNumber,
    name: studentName,
    age: studentAge,
    department: department,
    isEnrolled: isEnrolled,
    graduationDate: graduationDate,
    enrolledCourses: enrolledCourses
};
//data types
console.log(line);
console.log("data types");
console.log(line);
console.log("studentProfile: ",typeof studentProfile);
console.log("studentName: ",typeof studentName);
console.log("studentAge: ",typeof studentAge);
console.log("isEnrolled: ",typeof isEnrolled);
console.log("graduationDate: ",typeof graduationDate);
console.log("unAssignedVar: ",typeof unAssignedVar);
console.log("identificationNumber: ",typeof identificationNumber);
console.log("uniqueIdentifier: ",typeof uniqueIdentifier);
console.log("enrolledCourses: ",typeof enrolledCourses);
//strings
console.log(line);
console.log("strings");
console.log(line);
console.log("student name length: ",studentName.length);
console.log("uppercase: ",studentName.toUpperCase());
console.log("lowercase: ",studentName.toLowerCase());
console.log("first 3 letters: ",studentName.slice(0,3));
console.log("first 3 letters: ",studentName.substring(0,3));
console.log("is includes sam: ",studentName.includes("Sam"));
console.log("is includes a: ",studentName.includes("a"));
//strings concatenations
console.log(line);
console.log("strings concatenations");
console.log(line);
let combinedStudentName = firstName + " " + lastName;
console.log("combinedStudentName: ",combinedStudentName);
console.log("welcome " + combinedStudentName + " glad to have you");
let courseName = "javaScript fundamentals";
console.log(combinedStudentName + " is studying " + courseName + " (status: " + (isEnrolled?"rolled":"not rolled") + ")");
//Template Literals
console.log(line);
console.log("Template Literals");
console.log(line);
console.log(`student ${studentProfile.name}
age: ${studentProfile.age}
next year age: ${studentProfile.age + 1}
identification number: ${studentProfile.identificationNumber}
department: ${studentProfile.department}
enrolledCourses: ${studentProfile.enrolledCourses}
status: ${studentProfile.isEnrolled?"active":"inactive"}
total courses: ${studentProfile.enrolledCourses.length}
graduation date: ${studentProfile.graduationDate===null ? "not assigned yet" : studentProfile.graduationDate}
`);
