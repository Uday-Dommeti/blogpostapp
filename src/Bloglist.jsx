
function Bloglist({ blogs, setBlogsFn }) {
    function incLike(i) {
        blogs[i].likes += 1;
        setBlogsFn([...blogs])
    }
    function incDislike(i) {
        blogs[i].dislikes -= 1;
        setBlogsFn([...blogs]);
    }
    return (
        <div>
            <h4 className="mb-3 fw-bold">Blogs</h4>
            {blogs.length === 0 && (
                <p className="text-muted text-center">No blogs available</p>
            )}
            <div className="row g-3">
                {blogs.map((blog, i) => (
                    <div className="col-12" key={i}>
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title">{blog.title}</h5>
                                <p className="card-text text-muted">{blog.content}</p>
                                <div className="d-flex justify-content-between align-items-center">
                                    <button onClick={() => incLike(i)} className="btn btn-outline-primary btn-sm">👍 Likes {blog.likes}</button>
                                    <button onClick={() => incDislike(i)} className="btn btn-outline-danger btn-sm">👎 Dislikes {blog.dislikes}</button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default Bloglist;