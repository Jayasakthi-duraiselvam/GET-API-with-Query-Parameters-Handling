const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// Sample dataset (SDG 4: Quality Education - Student and Course Data)
const students = [
  { id: 1, name: "Alice Smith", age: 20, course: "Computer Science" },
  { id: 2, name: "Bob Johnson", age: 22, course: "Data Science" },
  { id: 3, name: "Charlie Brown", age: 19, course: "Computer Science" },
  { id: 4, name: "Diana Prince", age: 21, course: "Information Technology" },
  { id: 5, name: "Evan Wright", age: 23, course: "Software Engineering" },
  { id: 6, name: "Fiona Gallagher", age: 20, course: "Data Science" }
];

/**
 * @route GET /api/students
 * @description Get students. Optionally filter by name, age, and course via query parameters.
 * 
 * SDG Integration:
 * - SDG 4 (Quality Education): Modeling data for students and academic courses to promote educational management.
 * - SDG 9 (Industry, Innovation, Infrastructure): Demonstrating a robust, scalable API design pattern with proper error handling and filtering.
 */
app.get('/api/students', (req, res) => {
  try {
    // Extract query parameters
    const { name, age, course } = req.query;

    // Start with the full dataset
    let filteredStudents = [...students];

    // Filter by name (case-insensitive partial match)
    if (name) {
      if (typeof name !== 'string') {
        return res.status(400).json({ success: false, error: "Invalid parameter: 'name' must be a string." });
      }
      filteredStudents = filteredStudents.filter(s => 
        s.name.toLowerCase().includes(name.toLowerCase())
      );
    }

    // Filter by age (exact match)
    if (age) {
      const ageNum = parseInt(age, 10);
      if (isNaN(ageNum) || ageNum <= 0) {
        return res.status(400).json({ success: false, error: "Invalid parameter: 'age' must be a positive number." });
      }
      filteredStudents = filteredStudents.filter(s => s.age === ageNum);
    }

    // Filter by course (case-insensitive partial match)
    if (course) {
      if (typeof course !== 'string') {
        return res.status(400).json({ success: false, error: "Invalid parameter: 'course' must be a string." });
      }
      filteredStudents = filteredStudents.filter(s => 
        s.course.toLowerCase().includes(course.toLowerCase())
      );
    }

    // Return the response dataset
    res.status(200).json({
      success: true,
      count: filteredStudents.length,
      data: filteredStudents
    });

  } catch (error) {
    console.error("Error processing request:", error);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
});

// A fallback route for undefined endpoints
app.use((req, res) => {
  res.status(404).json({ success: false, error: "Endpoint not found. Try GET /api/students" });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Test the API at: http://localhost:${PORT}/api/students`);
});
