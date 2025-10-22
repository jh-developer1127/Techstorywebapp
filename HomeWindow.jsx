// import Courses from "./Courses";
import DailyStory from "./DailyStory";
import Footer from "./Footer";
import Home from "./Home";
import HomeCourse from "./HomeCourse";
import Search from "./Search";
import UserProfile from "./UserProfile";
import { Link } from "react-router-dom";
let HomeWindow = () => {
  return (
    <>
      <Home logo="Tech Story" />
      <Link to="/Searchwindow" className="Search-container" style={{marginBottom:20,color:"black",textDecoration:"none"}}>
        <div className="search-box">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input
            type="text"
            placeholder="What Are you looking for?"
          />
          <i class="fa-solid fa-microphone"></i>
        </div>
      </Link>
      <UserProfile userName=" Tech Story Team" />
      <DailyStory DailyStory="Daily Story" />
      <HomeCourse
        SrcCourseImg="https://tse2.mm.bing.net/th/id/OIP.sVxQ4d304vPUnnHHakigwQHaD4?pid=Api&P=0&h=180"
        TitleCourse="Ai "
        CourseInfo="Lorem ipsum dolor sit amet consectetur adipisicing."
      />
      <DailyStory />
      <DailyStory />
      <DailyStory />

      <Footer />
    </>
  );
};
export default HomeWindow;
