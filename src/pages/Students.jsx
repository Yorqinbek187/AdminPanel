import { useEffect, useState } from "react";

const Students = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("https://697f0046d1548030ab64eb59.mockapi.io/students")
      .then(res => res.json())
      .then(data => {
        setStudents(data);
      });
  }, []);

  return (
    <div className="page">
      <h1>Students</h1>

      <div className="studentsss">
        {students.map(el => (
          <div className="students__item" key={el.id}>
            <img className="students__img" src={el.avatar} alt="o'quvchi rasmi" />
            <h2 className="students__title1">{el.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Students;
