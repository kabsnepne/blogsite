import mongoose from 'mongoose';

const postSchema = new mongoose.Schema (
    {
        posttitle : {type: String, required: true},
        author :    {type: String, required: true},
        content:    {type: String, required: true},
        date:       {type: Date, default:Date.now}
    },
    {
        timestamps:true
    }
    );

const postObj = mongoose.model("Post",postSchema);

export default postObj; 