import "./App.css";
import PersonCard from "./components/PersonCard";
import { Person, Student, Teacher } from "./components/PersonClasses";

function App() {
  const person = new Person("Alex Johnson", 30);
  const student = new Student("Emma Watson", 20, "Computer Science");
  const teacher = new Teacher("Dr. James Wilson", 45, "Mathematics");

  return (
    <div className="app">
      <h1>Person Class Hierarchy</h1>

      <PersonCard
        title="Alex Johnson (Person)"
        age={person.age}
        message={person.introduce()}
      />

      <PersonCard
        title="Emma Watson (Student)"
        age={student.age}
        message={student.introduce()}
        extraLabel="Major"
        extraValue={student.major}
      />

      <PersonCard
        title="Dr. James Wilson (Teacher)"
        age={teacher.age}
        message={teacher.introduce()}
        extraLabel="Teaching"
        extraValue={teacher.subject}
      />
    </div>
  );
}

export default App;
