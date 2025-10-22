import React from "react";

const DetailsCourse = () => {
  return (
    <>
      <div className="Course-Container" style={{width:400,padding:20,display:"flex",flexDirection:"column",gap:25,margin:"auto"}}>
        <img src="https://tse2.mm.bing.net/th/id/OIP.sVxQ4d304vPUnnHHakigwQHaD4?pid=Api&P=0&h=180" alt="" style={{width:"100%",height:200,borderRadius:10}} />
        <h3 style={{fontSize:"2rem"}}>Title</h3>
        <div style={{display:"flex",gap:15}}>
          <span style={{paddingLeft:10,paddingRight:10,backgroundColor:"#d9d9d9",paddingTop:5,paddingBottom:5,borderRadius:7}}>Tech</span>
          <span style={{paddingLeft:10,paddingRight:10,backgroundColor:"#d9d9d9",paddingTop:5,paddingBottom:5,borderRadius:7}}>Data</span>
        </div>
        <p style={{maxHeight:200}}>
          Application Security - keeping software and devices free of threats;
          Information Security - protecting data integrity and privacy;
          Operational Security - managing and protecting data assets; Disaster
          Recovery . responding to cyber incidents and maintaining business
          continuity.
        </p>
      </div>
    </>
  );
};

export default DetailsCourse;
