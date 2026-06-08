import {useEmojiContext} from "../context/EmojiContext";

function Emojii() {
    const {emoji, handleSwitchEmoji} = useEmojiContext();
    return (
        <div className= "Emojii componentBox">
            Emoji: {emoji}
            <button onClick={handleSwitchEmoji}>Switch Emoji</button>
            </div>
    );
}
export default Emojii;