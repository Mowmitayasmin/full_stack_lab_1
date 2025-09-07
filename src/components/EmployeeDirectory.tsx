import { useEffect, useState } from "react";
import Department from "./Department";
import type { EmployeeData } from "../interfaces/EmployeeData";

const EmployeeDirectory = () => {
  const [data, setData] = useState<EmployeeData>({});

  useEffect(() => {
    fetch("/employees.json")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("Error loading employees:", err));
  }, []);

  return (
    <main id="employee-directory">
      {Object.entries(data).map(([department, employees]) => (
        <Department key={department} name={department} employees={employees} />
      ))}
    </main>
  );
};

export default EmployeeDirectory;
