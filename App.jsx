import { Route, Router, Routes } from "react-router-dom";
import HomeWindow from "./component/HomeWindow";
import Searchwindow from "./component/Searchwindow";
import CourseWindow from "./component/CourseWindow";
import QuizeWindow from "./component/QuizeWindow";
import ProfileWindow from "./component/ProfileWindow";
import DetailsWindow from "./component/DetailsWindow";
import CommunityWindow from "./component/CommunityWindow";

function App() {
  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<HomeWindow />}></Route>
          <Route path="/HomeWindow" element={<HomeWindow />}></Route>
          <Route path="/Searchwindow" element={<Searchwindow />}></Route>
          <Route path="/CourseWindow" element={<CourseWindow />}></Route>
          <Route path="/Quize" element={<QuizeWindow />}></Route>
          <Route path="/Profile" element={<ProfileWindow />}></Route>
          <Route path="/Community" element={<CommunityWindow/>} ></Route>
          <Route path="/DetailCourse" element={<DetailsWindow />}></Route>{" "}
        </Routes>
      </div>
    </>
  );
}

export default App;
