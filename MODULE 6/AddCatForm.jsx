import CatNames from "./cats";
import { useState } from "react";

function AddCatForm() {
    const [name, setName] = useState('');
    const [latinName, setLatinName] = useState('');
    const [image, setImage] = useState('');
    const [submitResult, setSubmitResult] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault(); 

        if (name.length < 3) {
            setSubmitResult('Cat name must be at least 3 characters long');
        } else if (latinName.length < 5) {
            setSubmitResult('Latin name must be at least 5 characters long');
        } else if (image.length < 5) {
            setSubmitResult('Image URL must be at least 5 characters long');
        } else {
            setSubmitResult('Cat added successfully!');
            // Here you would typically also add the new cat to your list of cats
        }
    }


    return (
        <div className="AddCatForm componentBox">
                 <form onSubmit={handleSubmit}>
            <button>Add Cat</button>
            <p>{submitResult}</p>
            <div className="formRow"> 
                <label>
                    Cat Name:
                    <input type="text" value={name} name="name" onChange={(e) => setName(e.target.value)} />
                </label>
            </div>
            <div className="formRow">
                <label>
                    Latin Name:
                    <input type="text" value={latinName} name="latinName" onChange={(e) => setLatinName(e.target.value)} />
                </label>
            </div>
            <div className="formRow">
                <label>
                    Image URL:
                    <input type="text" value={image} name="image" onChange={(e) => setImage(e.target.value)} />
                </label>
            </div>
            </form>
        </div>
    )};


    export default AddCatForm;