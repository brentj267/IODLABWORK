import { useState } from "react";

// save in Emoji.jsx
function Emoji() {
const [mood, setMood] = useState('😁');


// Calls setMood with a fixed value of 'ecstatic'
// begin with 'handle' prefix by convention
const handleWinLotto = () => {
setMood('🥳')

}

// Calls setMood with a conditional state value
const handleRunningLate = () => {
let newMood = '😖';
if (mood === '😖') newMood = '🫠'
else if (mood === '🫠') newMood = '🤯';
setMood(newMood)
}






return (
<div className="Emoji componentBox">
Current Mood: {mood}


<button onClick={() => setMood('🥱')}>up late</button>


<button onClick = {() => setMood('😤')}>Skipped lunch</button>


{/* Using custom event handler functions */}
<button onClick={handleRunningLate}>Running Late</button>
<button onClick={handleWinLotto}>Win Lotto</button>


</div>
)
}


export default Emoji;