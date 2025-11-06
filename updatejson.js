const fs = require('fs');

fs.readFile('student.json', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }
    let student;
    try {
        student = JSON.parse(data);
    } catch (parseErr) {
        console.error('Error parsing JSON:', parseErr);
        return;
    }

    student.name = "Jane Smith";
    student.grade = "A+";
    student.address = "Los Angeles";

    fs.writeFile('student.json', JSON.stringify(student, null, 2), (err) => {
        if (err) {
            console.error('Error writing file:', err);
            return;
        }
        console.log('File updated successfully');
    });
});
