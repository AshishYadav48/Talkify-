// import Status from "../Models/statusModel.js";

// export const uploadStatus = async (req, res) => {
//   try {
//     const media = req.file
//       ? `/uploads/${req.file.filename}`
//       : "";

//     const status = new Status({
//       userId: req.user._id,
//       media,
//       caption: req.body.caption,
//     });

//     await status.save();

//     res.status(201).json(status);

//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// };

// export const getStatus = async (req, res) => {
//   try {
//     const statuses = await Status.find()
//       .populate("userId", "username profilepic");

//     res.status(200).json(statuses);

//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// };

import Status from "../Models/statusModel.js";

export const uploadStatus = async (req, res) => {
  try {
    console.log("STATUS API HIT");
      console.log("req.file =", req.file);
    console.log("req.files =", req.files);
    console.log("req.body =", req.body);

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const newStatus = new Status({
      userId: req.user._id,
      image: `/uploads/${req.file.filename}`,
    });

    await newStatus.save();

    res.status(201).json({
      success: true,
      message: "Status uploaded",
      status: newStatus,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Upload Failed",
    });
  }
};

export const getStatus = async (req, res) => {
  try {
    const statuses = await Status.find().populate(
      "userId",
      "username profilepic"
    );

    const formattedStatuses = statuses.map((status) => ({
      ...status.toObject(),
      media: status.image,
    }));

    res.status(200).json(formattedStatuses);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error fetching statuses",
    });
  }
};