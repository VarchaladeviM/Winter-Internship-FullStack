const multer =require('multer');
const storage = multer.memoryStorage();//for cloudinary we need to use memory storage instead of disk storage

//local
// const storage=multer.diskStorage({
//     destination:function(req,file,cb){
//         cb(null,'uploads/')
//     },
//     filename:function(req,file,cb){
//         cb(null,Date.now()+'-'+file.originalname)
//     }
// })

//initialiize multer
const upload=multer({
    storage:storage,
    limits:{fileSize:1024*1024*2},
})
module.exports=upload;