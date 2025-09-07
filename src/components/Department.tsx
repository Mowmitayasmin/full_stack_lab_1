interface DepartmentProps {
  name: string;
  employees: string[];
}

const Department = ({ name, employees }: DepartmentProps) => {
  return (
    <section className="department">
      <h4>{name}</h4>
      <ul>
        {employees.map((employee, index) => (
          <li key={index}>{employee}</li>
        ))}
      </ul>
    </section>
  );
};

export default Department;
