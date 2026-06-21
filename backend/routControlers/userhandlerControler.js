// import Conversation from "../Models/conversationModels.js";
// import User from "../Models/userModels.js";

// export const getUserBySearch=async(req,res)=>{
// try {
//     const search = req.query.search || '';
//     const currentUserID = req.user._id;
//     const user = await User.find({
//         $and:[
//             {
//                 $or:[
//                     {username:{$regex:'.*'+search+'.*',$options:'i'}},
//                     {fullname:{$regex:'.*'+search+'.*',$options:'i'}}
//                 ]
//             },{
//                 _id:{$ne:currentUserID}
//             }
//         ]
//     }).select("-password").select("email")

//     res.status(200).send(user)

// } catch (error) {
//     res.status(500).send({
//         success: false,
//         message: error
//     })
//     console.log(error);
// }
// }


// export const getCorrentChatters=async(req,res)=>{
//     try {
//         const currentUserID = req.user._id;
//         const currenTChatters = await Conversation.find({
//             participants:currentUserID
//         }).sort({
//             updatedAt: -1
//             });

//             if(!currenTChatters || currenTChatters.length === 0)  return res.status(200).send([]);

//             const partcipantsIDS = currenTChatters.reduce((ids,conversation)=>{
//                 const otherParticipents = conversation.participants.filter(id => id !== currentUserID);
//                 return [...ids , ...otherParticipents]
//             },[])

//             const otherParticipentsIDS = partcipantsIDS.filter(id => id.toString() !== currentUserID.toString());

//             const user = await User.find({_id:{$in:otherParticipentsIDS}}).select("-password").select("-email");

//             const users = otherParticipentsIDS.map(id => user.find(user => user._id.toString() === id.toString()));

//             res.status(200).send(users)

//     } catch (error) {
//         res.status(500).send({
//             success: false,
//             message: error
//         })
//         console.log(error);
//     }
// }

import Conversation from "../Models/conversationModels.js";
import User from "../Models/userModels.js";

export const getUserBySearch = async (req, res) => {
  try {
    const search = req.query.search || "";

    // FIX
    const currentUserID = req.user._id;

    const user = await User.find({
      $and: [
        {
          $or: [
            {
              username: {
                $regex: ".*" + search + ".*",
                $options: "i",
              },
            },
            {
              fullname: {
                $regex: ".*" + search + ".*",
                $options: "i",
              },
            },
          ],
        },
        {
          _id: { $ne: currentUserID },
        },
      ],
    }).select("-password");

    res.status(200).send(user);

  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

export const getCorrentChatters = async (req, res) => {
  try {
    const currentUserID = req.user._id;

    const currenTChatters = await Conversation.find({
      participants: currentUserID,
    }).sort({
      updatedAt: -1,
    });

    if (!currenTChatters || currenTChatters.length === 0) {
      return res.status(200).send([]);
    }

    // ✅ Extract other participant ids safely
    const participantsIDS = currenTChatters.reduce(
      (ids, conversation) => {
        const otherParticipants = conversation.participants.filter(
          (id) =>
            id &&
            currentUserID &&
            id.toString() !== currentUserID.toString()
        );

        return [...ids, ...otherParticipants];
      },
      []
    );

    // ✅ Remove duplicates
    const uniqueIds = [...new Set(participantsIDS.map(id => id.toString()))];

    // ✅ Find users
    const users = await User.find({
      _id: { $in: uniqueIds },
    })
      .select("-password")
      .select("-email");

    res.status(200).send(users);

  } catch (error) {
    console.log("ERROR IN getCorrentChatters:", error);

    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};