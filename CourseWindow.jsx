import Category from "./Category";
import Courses from "./Courses";
import Footer from "./Footer";
import Home from "./Home";

let CourseWindow = () => {
  return (
    <>
      <Home logo="Tech Story" />
      <Category/>
      <Courses  idCourse="flip-toggle"
      Course1src="https://tse4.mm.bing.net/th/id/OIP.6gjJ_tRjWed5PK4QnbQA3wHaE8?pid=Api&P=0&h=180"
        titleCourse="Ai"
        Courseparagraph="This course introduces fundamental concepts of Artificial Intelligence (AI) to learners from any academic background. Participants will gain an understanding of core AI technologies, practical applications in various fields "
      />
      <Courses idCourse="flip-toggle-1"
      Course1src="https://tse4.mm.bing.net/th/id/OIP.PvD3Mi9HDpappwTxU5865QHaE7?pid=Api&P=0&h=180"
        titleCourse="Web Development"
        Courseparagraph="This course introduces fundamental concepts of Artificial Intelligence (AI) to learners from any academic background. Participants will gain an understanding of core AI technologies, practical applications in various fields "
      />
      <Courses idCourse="flip-toggle-3"
      Course1src="https://tse4.mm.bing.net/th/id/OIP.6gjJ_tRjWed5PK4QnbQA3wHaE8?pid=Api&P=0&h=180"
        titleCourse="Ai"
        Courseparagraph="This course introduces fundamental concepts of Artificial Intelligence (AI) to learners from any academic background. Participants will gain an understanding of core AI technologies, practical applications in various fields "
      />
      <Courses idCourse="flip-toggle-4"
      Course1src="https://tse4.mm.bing.net/th/id/OIP.6gjJ_tRjWed5PK4QnbQA3wHaE8?pid=Api&P=0&h=180"
        titleCourse="Ai"
        Courseparagraph="This course introduces fundamental concepts of Artificial Intelligence (AI) to learners from any academic background. Participants will gain an understanding of core AI technologies, practical applications in various fields "
      />
      <Footer />
    </>
  );
};
export default CourseWindow;
