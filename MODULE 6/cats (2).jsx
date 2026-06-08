import { useState } from "react";


function AddCatForm({onAddCat}) {
    const [name, setName] = useState('');
    const [latinName, setLatinName] = useState('');
    const [image, setImage] = useState('');
    const [submitResult, setSubmitResult] = useState('');

     const handleSubmit = (e) => {
        e.preventDefault();
        onAddCat({name, latinName, image})
     }
     return (
        <div className="AddCatForm componentBox">
            <form onSubmit={handleSubmit}>
            <label>Cat Name:
                <input type= "text" name= "name" value={name}
                onChange={(e) => setName(e.target.value)}/>
            </label>
            <label>
                Latin Name: 
                <input type="text" name= "latinName" value={latinName}
                onChange={(e) => setLatinName(e.target.value)}/>
            </label>
            <label>
                Image:
                <input name="image" type= "text" value={image}
                onChange={(e) => setImage(e.target.value)}/>
            </label>
            <button>submit</button>
            <p>{submitResult}</p>
            </form>
            </div>
     )
    }

function CatNames(){

const cats = [
{ id:1, name: 'Cheetah', latinName: 'Acinonyx jubatus', Image:'https://www.bing.com/ck/a?!&&p=caea635b52613ba4a68ee9ee0795b0a4c9898436835135ccf38514ed3e6e6465JmltdHM9MTc3NjAzODQwMA&ptn=3&ver=2&hsh=4&fclid=27d9e766-121c-6ffa-3d42-f1d913c96ebf&u=a1L2ltYWdlcy9zZWFyY2g_cT1jYXQrcGhvdG9zJmlkPTA1MjdGOTk0RUQyOTExQ0VGMUVCODhBMDFFMjYwNTg4NkQ5Njc3MDAmRk9STT1JUUZSQkE' },
{ id:2, name: 'Cougar', latinName: 'Puma concolor', Image: 'https://www.bing.com/ck/a?!&&p=54c7b93a9487f51ffb04969c803ddb20d8b80c6b32d2879f3a358efb16e67c60JmltdHM9MTc3NjAzODQwMA&ptn=3&ver=2&hsh=4&fclid=27d9e766-121c-6ffa-3d42-f1d913c96ebf&u=a1L2ltYWdlcy9zZWFyY2g_cT1jYXQrcGhvdG9zJmlkPTc5ODQyMDg4RjQ3QjI4QUMyMzg5N0I2NEUyRTU3MzgxOUQxNTVCQjcmRk9STT1JUUZSQkE' },
{  id:3, name: 'Jaguar', latinName: 'Panthera onca', Image: 'https://www.bing.com/ck/a?!&&p=5c415d6156f715ebc8d9768941ad8433df9ec8b0c69feab61481dd35027ac2b7JmltdHM9MTc3NjAzODQwMA&ptn=3&ver=2&hsh=4&fclid=27d9e766-121c-6ffa-3d42-f1d913c96ebf&u=a1L2ltYWdlcy9zZWFyY2g_cT1jYXQrcGhvdG9zJmlkPTc5ODQyMDg4RjQ3QjI4QUMyMzg5MEQ3Q0Y0MjlDRkMxOEM0M0NFRTcmRk9STT1JUUZSQkE' },
{  id: 4, name: 'Leopard', latinName: 'Panthera pardus',Image:'https://www.bing.com/ck/a?!&&p=292cc8581bc9a794e92836778cf8a8259eadc758f619c9e19fc558c56a92122bJmltdHM9MTc3NjAzODQwMA&ptn=3&ver=2&hsh=4&fclid=27d9e766-121c-6ffa-3d42-f1d913c96ebf&u=a1L2ltYWdlcy9zZWFyY2g_cT1jYXQrcGhvdG9zJmlkPTE5RDA2OTdFNTREMDI4M0I5QTc3NDQ0QzFEMDZCOUIwMEZGM0E2NzQmRk9STT1JUUZSQkE' },
{  id:5, name: 'Lion', latinName: 'Panthera leo' , Image: 'https://www.bing.com/ck/a?!&&p=caea635b52613ba4a68ee9ee0795b0a4c9898436835135ccf38514ed3e6e6465JmltdHM9MTc3NjAzODQwMA&ptn=3&ver=2&hsh=4&fclid=27d9e766-121c-6ffa-3d42-f1d913c96ebf&u=a1L2ltYWdlcy9zZWFyY2g_cT1jYXQrcGhvdG9zJmlkPTA1MjdGOTk0RUQyOTExQ0VGMUVCODhBMDFFMjYwNTg4NkQ5Njc3MDAmRk9STT1JUUZSQkE' },
{ id:6, name: 'Snow leopard', latinName: 'Panthera uncia' , Image: 'https://www.bing.com/ck/a?!&&p=caea635b52613ba4a68ee9ee0795b0a4c9898436835135ccf38514ed3e6e6465JmltdHM9MTc3NjAzODQwMA&ptn=3&ver=2&hsh=4&fclid=27d9e766-121c-6ffa-3d42-f1d913c96ebf&u=a1L2ltYWdlcy9zZWFyY2g_cT1jYXQrcGhvdG9zJmlkPTA1MjdGOTk0RUQyOTExQ0VGMUVCODhBMDFFMjYwNTg4NkQ5Njc3MDAmRk9STT1JUUZSQkE' },
{ id:7, name: 'Tiger', latinName: 'Panthera tigris' , Image: 'https://www.bing.com/ck/a?!&&p=caea635b52613ba4a68ee9ee0795b0a4c9898436835135ccf38514ed3e6e6465JmltdHM9MTc3NjAzODQwMA&ptn=3&ver=2&hsh=4&fclid=27d9e766-121c-6ffa-3d42-f1d913c96ebf&u=a1L2ltYWdlcy9zZWFyY2g_cT1jYXQrcGhvdG9zJmlkPTA1MjdGOTk0RUQyOTExQ0VGMUVCODhBMDFFMjYwNTg4NkQ5Njc3MDAmRk9STT1JUUZSQkE' },
]


// const CatItems = cats.map(cat => (
//     <li key={cat.id}><h2>{cat.name}</h2><p>{cat.latinName}</p><img src={cat.Image} alt={cat.name} /></li>
// ))


const [currentCats, setCurrentCats] = useState(cats);


const handleDelete = (idToDelete) => {
    const updatedCats = cats.filter((cats) => cats.id !== idToDelete);
    setCurrentCats(updatedCats);
}


const CatItems = currentCats.map(cat => (
    <li key={cat.id}><h2>{cat.name}</h2><p>{cat.latinName}</p><img src={cat.Image} alt={cat.name} /><button onClick={() => handleDelete(cat.id)}>Delete</button></li>
))


const handleReverseCats = () => {

    let newCats = [...currentCats];
    newCats.reverse();
    setCurrentCats(newCats);
}
const sortCats = () => {
    let newCats = [...currentCats];
    newCats = newCats.filter(cats => cats.latinName.startsWith('P'));
    setCurrentCats(newCats);
}

const handleAddCat = (newCat) => {
    newCat.id = currentCats.length +1;
    setCurrentCats([...currentCats, newCat])
}



return (
    <div className= 'CatNames componentBox '>

        <h1>Big Cats</h1>
        <ol>{CatItems}</ol>
        <button onClick={handleReverseCats}>Reverse Cats</button>
        <button onClick={sortCats}>Sort Cats</button>
        <AddCatForm onAddCat={handleAddCat}/>
         
        
    </div>
)


}

export default CatNames;