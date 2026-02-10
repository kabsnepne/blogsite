import postObj from '../postobjectmodel/posts.objectmodel.js';

const getrootsite = (req, res) => {
    try {
        res.status(200).json({message:'App connected successfully'});
    } catch (error) {
        res.status(500).json({message:'Server error'});
    }
}

const getallposts = async (req,res) => {
    try {
        console.log(req.params);
        const getallposts = await postObj.find();
        res.send(getallposts);
    } catch (error) {
        res.status(500).send(error);
    }
}

const createpost = async (req,res) => {
    try {
        const createpost = await postObj.create(req.body);
        res.json(createpost);
    } catch (error) {
        res.status(500).send(error);
    }
}

const getsinglepost = async (req,res) => {
    try {
        const {id} = req.params;      
        const getsinglepost = await postObj.findById(id);
        res.status(200).send(getsinglepost);
    } catch (error) {
        res.status(500).send(error);
    }
}

const deletepost = async (req,res) => {
    try {
        const {id} = req.params;
        const post  = await postObj.findById(id);
        if (!post) {                                    //checking if post exists before deleting
            res.status(404).send('Post doesnt exist');
        }
        else {
            const deletepost = await postObj.findByIdAndDelete(id);
            res.status(200).send(`The post: ${post.posttitle} has been deleted`);
        }
        
    } catch (error) {
        res.status(500).send(error);
    }
}

const updatepost = async (req,res) => {
    try {
        const {id} = req.params;
        const post  = await postObj.findById(id);
        if (!post) {
            res.status(404).send('Post not found');
        } else {
            const updatedpost = await postObj.findByIdAndUpdate(id,req.body,{new:true});
            res.status(200).send(updatedpost);
        }    
    } catch (error) {
        res.status(500).send(error)
    }
}

export {getrootsite, getallposts, createpost, getsinglepost, deletepost, updatepost};