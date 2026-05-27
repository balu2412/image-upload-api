const express=require("express");
const multer=require("multer");
const cors=require("cors");
const path=require("path");

const app=express();

app.use(cors());

app.use("/uploads",express.static("uploads"));

app.get("/",(req,res)=>{
    res.sendFile(
        path.join(__dirname,"index.html")
    );
});

const storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,"uploads/");
    },
    filename:function(req,file,cb){
        cb(null,Date.now()+"-"+file.originalname);
    }
});

const upload=multer({storage});

app.post(
"/upload",
upload.single("image"),
(req,res)=>{
    if(!req.file){
        return res.status(400).json({
            message:"No image uploaded"
        });
    }

    res.json({
        imageUrl:
        `http://localhost:5000/uploads/${req.file.filename}`
    });
});

app.listen(5000,()=>{
    console.log("Server running on port 5000");
});