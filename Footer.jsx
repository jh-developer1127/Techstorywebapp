import { Link } from "react-router-dom"; 
 let Footer = () => {
    return (
      <>
        <footer>
          <div className="footer">
            <Link  to="/HomeWindow" className="box">
              <i class="fa-regular fa-house"></i>
              <p>Home</p>
            </Link>
           
            <Link to="/CourseWindow" className="box">
              <i class="fa-solid fa-user-graduate"></i>
              <p>Courses</p>
            </Link>
            <Link to="/Community" className="box">
             <i class="fa-solid fa-users"></i>
              <p>Community</p>
            </Link>
            <Link to="/Quize" className="box">
             <i class="fa-solid fa-trophy"></i>
              <p>Quiz</p>
            </Link>
             <Link to="/Careers" className="box">
           <i class="fa-solid fa-briefcase"></i>
            <p>Careers</p>
          </Link>
          </div>
        </footer>
      </>
    );
  };
  export default Footer;
