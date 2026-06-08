import {Outlet} from 'react-router-dom';

export default function PostsPage() {
    return (
        <div className="PostsPage">

<h1>Posts</h1>
<Outlet />
        </div>
    );
}   