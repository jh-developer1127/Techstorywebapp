import { Link } from "react-router-dom";
let Courses =(props)=>{
    return(
        <>
          <div class="flip-card">
            <input type="checkbox" id={props.idCourse} hidden />
            <label className="flip-card-inner" for={props.idCourse}>
              <div className="flip-card-front">
                <img
                  src={props.Course1src}
                />  
                <div className="detail-course">
                  <h3>{props.titleCourse}</h3>
                  <h4>Subtitle</h4>
                  <div className="sub">
                    <span>Tech</span>
                    <span>Data</span>
                  </div>
                  <Link to="/DetailCourse" className="Enroll">
                    Enroll
                  </Link>
                </div>
              </div>
              <div className="flip-card-back">
                <h3>{props.titleCourse}</h3>
                <div className="sub">
                  <span>Tech</span>
                  <span>Data</span>
                </div>
                <p>
                  {props.Courseparagraph}
                </p>
                <Link to="/DetailCourse" className="Enroll">
                    Enroll
                  </Link>
              </div>
            </label>
          </div>
        </>
    )
}
export default Courses;