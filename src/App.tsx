import './App.css'

function App() {
  let studentName: string = "Philip John Cacay"
  let course: string = "Bachelor of Science in Information Technology"
  let isEnrolled: boolean = true
  let subjects: string[] = ["AppTech", "DBMWEB", "PROGIT"]

  return (
    <>
      <h1>{studentName}</h1>
      <p>{course}</p>
      <p>Student Status: {isEnrolled ? "Enrolled" :
        "Not enrolled"}</p>
      <h2>Subjects</h2>
      <ul>
        {subjects.map((subject, index) => (
          <li key={index}>{subject}</li>
        ))}
      </ul>
    </>
  )
}

export default App
