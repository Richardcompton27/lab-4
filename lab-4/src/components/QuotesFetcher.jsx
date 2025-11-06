import { useState, useEffect } from "react";
import PostContainer from "./postContainer";
//heads up in the git you will see this is my file from the lecture so im using it as a reference to get me going
//and also as its structure is close enough for the basic data 
//so some of the names might be off
export default function PostFetcher()
{
const URL = "https://jsonplaceholder.typicode.com/posts";
const [post, setPost] = useState({title: "", body: ""});
const [isLoading, setIsLoading] = useState(true);
//const [newPost, setNewPost] = useState({title: "", body: ""});

/*
data.map(() => ({
     =
 ]
    }))
*/


useEffect(() => {
    fetchPost();
}, [])


const fetchPost = async() => {
    const response = await fetch(URL);
    const data = await response.json();
    console.log(data);
    setPost({title: data.title, author: data.body});
    setIsLoading(false);
};

 //fetchQuote();
/*
 return (<div>
    <h1> quote fetcher </h1>
    {isLoading && <h2>loading... </h2>}
    <p>{post.title}</p>
    <p>{post.body}</p>
    <button onClick={() => fetchPost()}>Get new Quote</button>
 </div>);
*/
return (
    <div>
    <PostContainer
     isLoading = {isLoading}
     post = {post}
     //newPost = {newPost}
     />

    </div>
)
}