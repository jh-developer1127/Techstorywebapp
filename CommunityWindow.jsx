import Home from "./Home";
import  CommunityPost from "./CommunityPostImg";
import CommunitySimplePost from "./CommunitySimplePost";
import CommunityPostMulti from "./CommunityPostMulti";
import Footer from "./Footer";

let CommunityWindow=()=>{
    return (
        <>
        <Home logo="Tech Story"/>
        <CommunityPost/>
        <CommunitySimplePost/>
        <CommunityPostMulti/>
        <Footer/>
        </>
    )
};

export default CommunityWindow;