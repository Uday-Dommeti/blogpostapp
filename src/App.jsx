import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Addblog from './Addblog'
import Bloglist from './Bloglist'

function App() {
  var [blogs, setBlogs] = useState([
    {
      title: 'morning vibes',
      content:
        "Surprise been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchan",
      likes: 456450,
      dislikes: 40,
    },
    {
      title: 'react basic',
      content:
        "readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like re",
      likes: 19223,
      dislikes: 12,
    },
    {
      title: 'Where can I get some?',
      content:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need t essentially unchan",
      likes: 12312,
      dislikes: 230,
    },
  ]);
  return (
    <div className="container my-4">
      <div className="card shadow-sm border-success">
        <div className="card-header bg-success text-white text-center">
          <h4 className="mb-0">My Social Blogs</h4>
        </div>

        <div className="card-body">
          <Addblog blogs={blogs} setBlogsFn={setBlogs} />
          <hr />
          <Bloglist blogs={blogs} setBlogsFn={setBlogs} />
        </div>
      </div>
    </div>
  )

}

export default App
