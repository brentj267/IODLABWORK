function PostCard ({title, subtitle, onButtonClick}) {
    return (
        <div className="post-card">
            <h2>{title}</h2>
            <p>{subtitle}</p>
            <button onClick={onButtonClick}>Read More</button>
        </div>
    );
}

export default PostCard; 