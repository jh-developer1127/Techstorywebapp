import React, { useEffect, useRef } from "react";
import Courses from './Courses';
import { Link } from "react-router-dom";

const HomeCourse = (props) => {
  const courseListRef = useRef(null);
  const sliderScrollerRef = useRef(null);
  const scrollbarThumbRef = useRef(null);
  const prevButtonRef = useRef(null);
  const nextButtonRef = useRef(null);

  useEffect(() => {
    const CourseList = courseListRef.current;
    const sliderScroller = sliderScrollerRef.current;
    const scrollbarThumb = scrollbarThumbRef.current;
    const sliderButtons = [prevButtonRef.current, nextButtonRef.current];

    if (
      !CourseList ||
      !sliderScroller ||
      !scrollbarThumb ||
      sliderButtons.includes(null)
    )
      return;

    const maxScrollLeft = CourseList.scrollWidth - CourseList.clientWidth;

    const handleSlideButtons = () => {
      sliderButtons[0].style.display =
        CourseList.scrollLeft <= 0 ? "none" : "block";
      sliderButtons[1].style.display =
        CourseList.scrollLeft >= maxScrollLeft ? "none" : "block";
    };

    const updateScrollThumbPosition = () => {
      const scrollPosition = CourseList.scrollLeft;
      const maxThumbPosition =
        sliderScroller.clientWidth - scrollbarThumb.offsetWidth;
      const thumbPosition =
        (scrollPosition / maxScrollLeft) * maxThumbPosition || 0;
      scrollbarThumb.style.left = `${thumbPosition}px`;
    };

    const onScroll = () => {
      handleSlideButtons();
      updateScrollThumbPosition();
    };

    const onThumbMouseDown = (e) => {
      e.preventDefault();
      const startX = e.clientX;
      const thumbLeftStart = scrollbarThumb.offsetLeft;

      const maxThumbPosition =
        sliderScroller.clientWidth - scrollbarThumb.offsetWidth;

      const onMouseMove = (eMove) => {
        const deltaX = eMove.clientX - startX;
        let newLeft = thumbLeftStart + deltaX;
        newLeft = Math.max(0, Math.min(maxThumbPosition, newLeft));
        scrollbarThumb.style.left = `${newLeft}px`;
        CourseList.scrollLeft = (newLeft / maxThumbPosition) * maxScrollLeft;
      };

      const onMouseUp = () => {
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
      };

      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    };

    scrollbarThumb.addEventListener("mousedown", onThumbMouseDown);

    sliderButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const direction = button.id === "prev-slide" ? -1 : 1;
        const scrollAmount = CourseList.clientWidth * direction;
        CourseList.scrollBy({ left: scrollAmount, behavior: "smooth" });
      });
    });

    CourseList.addEventListener("scroll", onScroll);

    // Initialize state
    handleSlideButtons();
    updateScrollThumbPosition();

    // Cleanup listeners on unmount
    return () => {
      scrollbarThumb.removeEventListener("mousedown", onThumbMouseDown);
      sliderButtons.forEach((button) =>
        button.removeEventListener("click", () => {})
      ); // we may need to keep actual handler references if more precise removal needed
      CourseList.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
       <> <h3 style={{color:"",marginTop:50 ,marginLeft:20,fontSize:30}}>Courses</h3>  
    <div className="container" style={{padding:10 ,margin:10 ,marginBottom:20}}>
      <div className="slider-wrapper">
        <div
          ref={courseListRef}
          className="list-course"
          style={{ overflowX: "auto" }}
        > 
          {/* Your course-box contents here */}
          {[...Array(7)].map((_, idx) => (
            <div key={idx} className="course-box">
              <img
                src={props.SrcCourseImg}
                alt="Img Loading"
              />
              
              <h3>{props.TitleCourse}</h3>
              <p>{props.CourseInfo}</p>
              <div>
                <span>Data</span>
                <span>Tech</span>
              </div>
              <Link to="/DetailCourse" className="Course-btn">
                Enroll
              </Link>
            </div>
          ))}
        </div>
        <div className="next-prev-btns">
          <button
            ref={prevButtonRef}
            className="slide-button left-button"
            id="prev-slide"
          >
            <i className="fa-solid fa-arrow-left" />
          </button>
          <button
            ref={nextButtonRef}
            className="slide-button Right-button"
            id="next-slide"
          >
            <i className="fa-solid fa-arrow-right" />
          </button>
        </div>
      </div>
      <div className="slider-scrollbar" ref={sliderScrollerRef}>
        <div className="scrollbar-track">
          <div className="scrollbar-thumb" ref={scrollbarThumbRef} />
        </div>
      </div>
    </div>
    </>

  );
};

export default HomeCourse;
