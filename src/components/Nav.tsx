const Nav = () => {
  return (
    <nav>
      <div className="logo">
        <img src="/logo.png" width={50} height={50} alt="Company Logo" />
        <span>Pixell River Financial</span>
      </div>
      <ul>
        <li>
          <a href="#">Employees</a>
        </li>
        <li>
          <a href="#">Organization</a>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
