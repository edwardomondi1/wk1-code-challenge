// Prompt user for marks
// let marks = parseInt(prompt("Enter student marks (0-100):"));

// Validate input
function studentGradeGenerator(marks) {
if (isNaN(marks) || marks < 0 || marks > 100) {
  console.log("Invalid input! Please enter a number between 0 and 100.");
} else if (marks > 79) {
    console.log("grade = A");
  } else if (marks >= 60) {
    console.log("grade = B");
  } else if (marks >= 49) {
    console.log("grade = C");
  } else if (marks >= 40) {
    console.log("grade = D");
  } else {
    console.log("grade = E");
  }
}
studentGradeGenerator(45); // Example call