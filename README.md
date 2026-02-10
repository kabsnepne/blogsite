Documenting my progress along the way:

BACKEND -
This is going to be the backend for the blog website.

Tools used:
node.js (comes with npm)- installed already on my local PC v24.11.1
express 
MongoDB - account created already
React router


CRUD functions (APIs)
/getposts
/getsinglepost
/createnewpost
/editpost
/deletepost

npm init // initializes the project i.e. creates package.json file

npm i express //installs express package with the 'node_modules' dependencies folder and package-lock.json file in the project folder - express has functions for running and using the backend app (nodejs).

npm install //installs dependencies
npm start   //starts the node server
npm i mongoose //install mongoose for MongoDB
npm i dotenv --save //create .env file to save the MongoDB connection string (with     username:password)
npm i -D nodemon //installs nodemon, a tool that auto-restarts nodejs server every time a change is saved to any of the files in the project, very handy as we don't have to manually CTRL+C, node index.js for every filesave


installing middleware is very important for additional functionality
like app.use(express.json());  in index.js
spent hours troubleshooting this trying to get my nodejs server to read the post request body sent
from Postman, it kept showing req.body as 'undefined' in the terminal in vscode when I did 
console.log(req.body) inside the createpost controller function even but, postman kept showing the 
proper body values that I had entered. Fixed by following this: https://community.postman.com/t/trying-to-send-form-data-but-im-getting-req-body-as-undefined/6002/6

Frontend -

This is going to be the frontend for the site.

Tools used:
React JS
Vite

Axios - for calling the backend
