const mongoose=require("mongoose")
const userSchema=new mongoose.SchemaType({
    UserName:{
        type:String,
        required:true,
    },
    Email:{
        type:String,
        required:true,
    }
});
MediaSourceHandle.exports=mongoose.model("User",userSchema);