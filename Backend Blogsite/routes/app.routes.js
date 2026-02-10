import express from 'express';
const router = express.Router(); 
import {getrootsite,getallposts,createpost,getsinglepost,deletepost,updatepost} from '../controllers/app.controllers.js';

//get root site
router.get('/',getrootsite);

// get all posts
router.get('/posts', getallposts);

//create a new post
router.post('/posts/create',createpost)

//get single post
router.get('/posts/:id',getsinglepost);

//delete existing post
router.delete('/posts/:id',deletepost);

//update existing post
router.patch('/posts/update/:id',updatepost);

export default router;