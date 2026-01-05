import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaLock, FaPlayCircle, FaStar } from "react-icons/fa";
import img from "../assets/empty.jpg";
import Card from "../components/Card.jsx";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedCourseData } from "@/redux/courseSlice";
import axios from "axios";
import { serverUrl } from "@/App";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";


function ViewCourse() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const { courseData } = useSelector((store) => store.course);
  const { userData } = useSelector((store) => store.user);
  const dispatch = useDispatch();
 

  const [isEnrolled, setIsEnrolled] = useState(false);
  const { selectedCourseData } = useSelector((store) => store.course);
  useEffect(() => {
    if (!courseData || courseData.length === 0) return;

    const course = courseData.find((c) => c._id === courseId);

    if (course) {
      console.log("Matched course:", course);
      dispatch(setSelectedCourseData(course));
    }
  }, [courseData, courseId, dispatch]);

  /* ------------------ DUMMY COURSE DATA ------------------ */
  const course = {
    title: "Machine Learning Bootcamp",
    subTitle: "From beginner to advanced ML concepts",
    price: "₹299",
    category: "Machine Learning",
    thumbnail: img,
    lectures: [
      {
        lectureTitle: "Introduction to ML",
        isPreviewFree: true,
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      },
      {
        lectureTitle: "Supervised Learning",
        isPreviewFree: false,
      },
      {
        lectureTitle: "Unsupervised Learning",
        isPreviewFree: false,
      },
    ],
  };

  const creator = {
    name: "Abhishek Kumar",
    email: "abhishek@gmail.com",
    description: "Full Stack Developer & ML Educator",
    photoUrl: img,
  };

  const otherCourses = [
    {
      _id: "1",
      title: "Full Stack MERN",
      price: "₹399",
      category: "Web Dev",
      thumbnail: img,
    },
    {
      _id: "2",
      title: "Node.js Backend",
      price: "₹199",
      category: "Backend",
      thumbnail: img,
    },
  ];

  /* ------------------ UI STATES ------------------ */
  const [selectedLecture, setSelectedLecture] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading,setLoading] =useState(false)
  /* ------------------ UI ONLY ------------------ */
  const handleReviewUI = () => {
    console.log("Rating:", rating);
    console.log("Comment:", comment);
    setRating(0);
    setComment("");
  };

  const handleEnrolled = async (userId, courseId) => {
    try {
      const orderData = await axios.post(
        `${serverUrl}/api/payment/order`,
        { userId, courseId },
        { withCredentials: true }
      );
      console.log(orderData);
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderData.data.amount,
        currency: "INR",
        name: "VIRTUAL COURSES",
        description: "COURSE ENROLLMENT PAYMENT",
        order_id: orderData.data.id,
        handler: async function (response) {
          console.log("Razorpay Response", response);
          try {
            const res = await axios.post(
              `${serverUrl}/api/payment/verify`,
              {courseId, userId,...response},
              { withCredentials: true }
            );
             // ✅ FRONTEND STATE UPDATE
           setIsEnrolled(true);
            toast.success(res.data.message);
          } catch (error) {
            toast.error(
              error.response?.data?.message || "Payment verification failed"
            );
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.log(error);
    }
  };
   const checkEnrollment = () => {
  const verify = userData?.enrolledCourses?.some(c => {
    const enrolledId = typeof c === 'string' ? c : c._id;
    return enrolledId?.toString() === courseId?.toString();
  });

  console.log("Enrollment verified:", verify);
  if (verify) {
    setIsEnrolled(true);
  }
};

 
useEffect(() => {
   
   checkEnrollment()
  }, [courseId,courseData])


  const handleReview = async()=>{

     try {
      setLoading(true)
          const result = await axios.post(`${serverUrl}/api/review/givereview`,{rating,comment,courseId},{withCredentials:true})
             toast.success("Review Added");
             console.log(result.data);
             setComment("");
             setRating(0);
     } catch (error) {
      setLoading(true)
          console.log(error);
           setComment("");
             setRating(0);
           
     }finally{
      setLoading(false)
     }
  }
   const calculatedReview = (reviews)=>{
    if(!reviews || reviews.length==0){
      return 0;
    }
    const total = reviews.reduce((sum,review)=>sum +review.rating,0);
     return (total/reviews.length).toFixed(1)
   }
  const avgRating = calculatedReview(selectedCourseData?.reviews);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-xl p-6 space-y-6">
        {/* Thumbnail + Info */}
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-1/2">
            <FaArrowLeftLong
              className="text-black w-6 h-6 cursor-pointer mb-2"
              onClick={() => navigate("/")}
            />
            <img
              src={selectedCourseData?.thumbnail || img}
              alt="Course"
              className="rounded-xl w-full object-cover"
            />
          </div>

          <div className="flex-1 space-y-3">
            <h1 className="text-2xl font-bold">
              {selectedCourseData?.title.toUpperCase()}
            </h1>
            <p className="text-gray-600">{selectedCourseData?.subTitle}</p>

            <div className="text-yellow-500">⭐ {avgRating||0}</div>

            <p className="text-lg font-semibold">
              ₹{selectedCourseData?.price}
            </p>
            {/* Highlights */}
            <ul className="text-sm text-gray-700 space-y-1 pt-2">
              <li>✅ 10+ hours of video content</li>
              <li>✅ Lifetime access to course materials</li>
            </ul>
           {!isEnrolled ?<button className="bg-[black] text-white px-6 py-2 rounded hover:bg-gray-700 mt-3" onClick={()=>handleEnrolled(userData._id,courseId)}>
              Enroll Now
            </button> :
            <button className="bg-green-200 text-green-600 px-6 py-2 rounded hover:bg-gray-100 hover:border mt-3" onClick={()=>navigate(`/viewlecture/${courseId}`)}>
             Watch Now
            </button>
            }
          </div>
        </div>

        {/* What You'll Learn */}
        <div>
          <h2 className="text-xl font-semibold mb-2">What You’ll Learn</h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-1">
            <li>Learn {selectedCourseData?.category} from Beginning</li>
          </ul>
        </div>

        {/* Requirements */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Requirements</h2>
          <p className="text-gray-700">
            Basic programming knowledge is helpful but not required.
          </p>
        </div>

        {/* Who This Course Is For */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Who This Course is For</h2>
          <p className="text-gray-700">
            Beginners, aspiring developers, and professionals looking to upgrade
            skills.
          </p>
        </div>

        {/* Curriculum */}
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-2/5 p-4 border rounded-xl">
            <h2 className="font-bold mb-3">Course Curriculum</h2>

            {selectedCourseData?.lectures?.map((lec, index) => (
              <button
                key={index}
                disabled={!lec.isPreviewFree}
                onClick={() => lec.isPreviewFree && setSelectedLecture(lec)}
                className={`flex items-center gap-3 w-full px-4 py-2 mb-2 rounded border ${
                  lec.isPreviewFree
                    ? "hover:bg-gray-100"
                    : "opacity-50 cursor-not-allowed"
                }`}
              >
                {lec.isPreviewFree ? <FaPlayCircle /> : <FaLock />}
                {lec.lectureTitle}
              </button>
            ))}
          </div>

          {/* Video Preview */}
          <div className="w-full md:w-3/5 p-4 border rounded-xl">
            <div className="aspect-video bg-black flex items-center justify-center mb-3">
              {selectedLecture?.videoUrl ? (
                <video
                  src={selectedLecture.videoUrl}
                  controls
                  className="w-full h-full"
                />
              ) : (
                <span className="text-white">Select free preview</span>
              )}
            </div>

            <h3 className="font-semibold">
              {selectedLecture?.lectureTitle || "Lecture Title"}
            </h3>
          </div>
        </div>

        {/* Review UI */}
        <div className="border-t pt-4">
          <h2 className="font-semibold mb-2">Write a Review</h2>

          <div className="flex gap-1 mb-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <FaStar
                key={s}
                onClick={() => setRating(s)}
                className={`cursor-pointer ${
                  s <= rating ? "text-yellow-500" : "text-gray-300"
                }`}
              />
            ))}
          </div>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full border rounded p-2"
            placeholder="UI only review..."
          />

          <button
            onClick={handleReview}
            className="bg-black text-white px-4 py-2 rounded mt-2" disabled={loading}
          >
            {loading?<ClipLoader size={30} color="white"/>:"Submit Review"}
          </button>
        </div>

        {/* Instructor */}
        <div className="flex gap-4 border-t pt-4">
          <img src={creator.photoUrl} className="w-16 h-16 rounded-full" />
          <div>
            <h3 className="font-semibold">{creator.name}</h3>
            <p className="text-sm text-gray-600">{creator.description}</p>
            <p className="text-sm text-gray-600">{creator.email}</p>
          </div>
        </div>

        {/* Other Courses */}
        <div>
          <h2 className="font-semibold mb-3">Other Courses by Instructor</h2>

          <div className="flex flex-wrap gap-4">
            {otherCourses.map((c) => (
              <Card
                key={c._id}
                thumbnail={c.thumbnail}
                title={c.title}
                price={c.price}
                category={c.category}
                id={c._id}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewCourse;
