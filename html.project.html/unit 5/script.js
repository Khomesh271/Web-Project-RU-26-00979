async function showStudent() {

    let response = await fetch("student.json");
    let data = await response.json();

    document.getElementById("student").innerHTML = `
        <h2>Student Details</h2>
        <p>Name: ${data.name}</p>
        <p>Roll Number: ${data.rollNo}</p>
        <p>Course: ${data.course}</p>
        <p>College: ${data.college}</p>
        <p>Marks: ${data.marks}</p>
    `;
}