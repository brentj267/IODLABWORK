import Card from 'react-bootstrap/Card';
import { useState } from 'react';


function LoginForm() {
// input state values always need to be strings - empty initially
const [userEmail, setUserEmail] = useState('');
const [userPassword, setUserPassword] = useState('');
// new state value for showing submission messages to user


const [submitResult, setSubmitResult] = useState('');


const handleSubmit = (e) => {
e.preventDefault();
if (userPassword.length < 5) {
setSubmitResult('Password must be at least 5 characters long');
} else if (userPassword === userEmail) {
setSubmitResult('Password must not match email address');
} else {
setSubmitResult('Successful login.');
}
}
return (
<div className="LoginForm Card">
<form onSubmit={handleSubmit}>
<button>Log In</button>
<p>{submitResult}</p>
<div className="LoginForm componentBox">
<div className="formRow">
<label>Email Address:
<input type="email" value={userEmail} name="userEmail"
onChange={(e) => setUserEmail(e.target.value)} />
</label>
</div>
<div className="formRow">
<label>Password:
<input type="password" value={userPassword} name="password"
onChange={(e) => setUserPassword(e.target.value)} />
</label>
</div>
</div>
</form>
</div>
)
}



export default LoginForm;