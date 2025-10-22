import Footer from "./Footer";
import Home from "./Home";
import Search from "./Search";

let Searchwindow = () => {
  return (
    <>
    <Home  logo="Tech Story"/>
    <Search/>   
      <div className="topic-main-box">
        <div
          className="topic-box"
          style={{ backgroundImage: "linear-gradient(to right,#95C392,white)" }}
        >
          <h4 id="topic-txt">
            Programming <br /> Foundations
          </h4>
        </div>
        <div
          className="topic-box"
          style={{ backgroundImage: "linear-gradient(to right,#67B8D7,white)" }}
        >
          <h4 id="topic-txt">
            Cybersecurity <br /> Essentials
          </h4>
        </div>
      </div>
      <div className="topic-main-box">
        <div
          className="topic-box"
          style={{ backgroundImage: "linear-gradient(to right,#FAE450,white)" }}
        >
          <h4 id="topic-txt">
            Programming <br /> Foundations
          </h4>
        </div>
        <div
          className="topic-box"
          style={{ backgroundImage: "linear-gradient(to right,#FFAD5B,white)" }}
        >
          <h4 id="topic-txt">
            Cybersecurity <br /> Essentials
          </h4>
        </div>
      </div>
      <div className="topic-main-box">
        <div
          className="topic-box"
          style={{ backgroundImage: "linear-gradient(to right,#EA7C7C,white)" }}
        >
          <h4 id="topic-txt">
            Programming <br /> Foundations
          </h4>
        </div>
        <div
          className="topic-box"
          style={{ backgroundImage: "linear-gradient(to right,#FF91D7,white)" }}
        >
          <h4 id="topic-txt">
            Cybersecurity <br /> Essentials
          </h4>
        </div>
      </div>
      <div className="topic-main-box">
        <div
          className="topic-box"
          style={{ backgroundImage: "linear-gradient(to right,#C9A0FF,white)" }}
        >
          <h4 id="topic-txt">
            Programming <br /> Foundations
          </h4>
        </div>
        <div
          className="topic-box"
          style={{ backgroundImage: "linear-gradient(to right,#8EB6FF,white)" }}
        >
          <h4 id="topic-txt">
            Cybersecurity <br /> Essentials
          </h4>
        </div>
      </div>
      <Footer/> 
    </>
  );
};
export default Searchwindow;
