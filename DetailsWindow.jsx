import DetailsCourse from "./DetailsCourse";
import Footer from "./Footer";
import Home from "./Home";
import Stories from "./Stories";

let DetailsWindow = () => {
  return (
    <>
      <div style={{ display: "flex", gap: 20, flexDirection: "column" }}>
        <Home logo="Tech Story" />
        <DetailsCourse />
        <Stories />
        <Stories />
        <Stories />
        <Footer />
      </div>
    </>
  );
};

export default DetailsWindow;
