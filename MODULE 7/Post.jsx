import {useEffect, useState} from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "@mui/material/Button";

export default function Post() {
    const {id} = useParams();
    const navigate = useNavigate();
    const [postData, setPostData] = useState(null); 

useEffect(() => {
    async function getPost() {
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/posts/${id}`
        );
        const data = await response.json();
        setPostData(data);
    }
    getPost();
}, [id]);

if (!postData) {
    return <p>Loading...</p>;
}
return (
    <div>
        <h2>{postData.title}</h2>
        <p>{postData.body}</p>
        <Button variant="contained" onClick={() => navigate("/posts")}>
            Back to Posts
        </Button>   
    </div>
); 
}