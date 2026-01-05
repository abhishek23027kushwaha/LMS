import Course from "../models/courseModel.js";


export const searchWithAi = async(req,res)=>{
     try {
          const {input} = req.body;
          if(!input){
               return res.status(400).json({message:"Search query is required"})
          }
         
    const courses = await Course.find({
      isPublished: true,
     $or: [
    { title: { $regex: input, $options: 'i' } },
    { subTitle: { $regex: input, $options: 'i' } },
    { description: { $regex: input, $options: 'i' } },
    { category: { $regex: input, $options: 'i' } },
    { level: { $regex: input, $options: 'i' } }
  ]
    });

    if(courses.length>0){
    return res.status(200).json(courses);
    }
//     }else{
//        const courses = await Course.find({
//       isPublished: true,
//      $or: [
//     { title: { $regex: keyword, $options: 'i' } },
//     { subTitle: { $regex: keyword, $options: 'i' } },
//     { description: { $regex: keyword, $options: 'i' } },
//     { category: { $regex: keyword, $options: 'i' } },
//     { level: { $regex: keyword, $options: 'i' } }
//   ]
//     });
//        return res.status(200).json(courses);
//     }


   

     } catch (error) {
          console.log(error)
          
     }
}