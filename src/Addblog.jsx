import { useRef, useState } from "react";

function Addblog({ blogs, setBlogsFn }) {
    var tref = useRef();
    var textref = useRef();
    var [blog, setBlog] = useState({
        title: "",
        content: "",
        likes: 0,
        dislikes: 0
    });
    function updateBlog(ev) {
        setBlog({ ...blog, title: ev.target.value })
    }
    function updateBlogContent(ev) {
        setBlog({ ...blog, content: ev.target.value })
    }
    function addNewBlog(e) {
        e.preventDefault();
        setBlogsFn([...blogs, blog]);
        tref.current.value = "";
        textref.current.value = "";
    }
    return (
        <div className="card shadow-sm mb-4">
            <div className="card-body">
                <h5 className="card-title mb-3 fw-bold">Create a New Blog</h5>

                <form onSubmit={(e) => addNewBlog(e)}>
                    <div className="mb-3">
                        <label className="form-label">Title</label>
                        <input
                            type="text"
                            className="form-control"
                            ref={tref}
                            onChange={(e) => updateBlog(e)}
                            placeholder="Enter blog title"
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Content</label>
                        <textarea
                            className="form-control"
                            rows="5"
                            ref={textref}
                            onChange={(e) => updateBlogContent(e)}
                            placeholder="Write your blog content here..."
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-success w-100">Add Blog</button>
                </form>
            </div>
        </div>
    )

}
export default Addblog;