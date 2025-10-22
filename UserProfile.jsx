import { Link } from "react-router-dom";
let UserProfile = (props) => {
  return (
    <>
      <div className="profile-main">
        <h3>Hey! {props.userName},</h3>
        <div className="streak">
          <img
            src="https://tse1.mm.bing.net/th/id/OIP.t9k7K2CgwdVZOZ30yj00ywHaE2?pid=Api&P=0&h=180"
            alt=""
          />
          <p className="streak-txt">3</p>
          <Link to="/Profile">
            <i id="prf-icon" className="fa-solid fa-user" />
          </Link>
        </div>
      </div>
    </>
  );
};
export default UserProfile;
