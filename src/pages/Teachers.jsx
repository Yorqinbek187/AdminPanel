import { useEffect, useState } from "react";

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    fetch("https://697f0046d1548030ab64eb59.mockapi.io/teachers")
      .then(res => res.json())
      .then(data => {
        setTeachers(data);
      });
  }, []);

  return (
    <div className="page">
      <h1>Teachers</h1>

      <div className="teachersss">
        {teachers.map(el => (
          <div key={el.id}>
            <h2 className="students__title1">{el.name}</h2>
            <img className="students__img" src={el.avatar} alt="o'qituvchi rasmi" />
            <h2 className="students__title1">{el.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Teachers;
