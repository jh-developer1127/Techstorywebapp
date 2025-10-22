import { Link } from "react-router-dom";
let Stories = () => {
  return (
    <>
      <div
        className="Stories"
        style={{
          width: 400,
          display: "flex",
          flexDirection: "column",
          padding: 10,
          margin: "auto",
          gap: 10,
          border:"1px solid #0000006b",
          borderRadius:5
        }}
      >
        <img
          src="https://tse2.mm.bing.net/th/id/OIP.sVxQ4d304vPUnnHHakigwQHaD4?pid=Api&P=0&h=180"
          alt=""
          style={{ width: "100%", height: 200, borderRadius: 10 }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            width: 400,
          }}
        >
          <i style={{ fontSize: 22 }} class="fa-regular fa-heart"></i>
          <i style={{ fontSize: 22 }} class="fa-regular fa-comment"></i>
          <i style={{ fontSize: 22 }} class="fa-solid fa-share"></i>
          <i style={{ fontSize: 22 }} class="fa-regular fa-bookmark"></i>
        </div>
        <Link
          to="/"
          style={{
            margin:"auto",
            display: "flex",
            justifyContent: "center",
            alignContent: "center",
            width: 350,
            gap: 10,
            color: "black",
            textDecoration: "none",
            fontSize:18,
            border:"1px solid #11111179",
            borderRadius:5,
            padding:"5px",
            backgroundColor:"lightgreen"
          }}
        >
          Star <i class="fa-solid fa-play"></i>
        </Link>
      </div>
    </>
  );
};

export default Stories;
