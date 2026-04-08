import React, { useState } from "react";

function App() {

  const [posts, setPosts] = useState([
    { id: 1, text: "This is a helpful educational post.", status: "Pending" },
    { id: 2, text: "Spam advertisement content.", status: "Pending" },
    { id: 3, text: "Learning React JS is interesting.", status: "Pending" }
  ]);

  const approvePost = (id) => {
    setPosts(posts.map(post =>
      post.id === id ? { ...post, status: "Approved" } : post
    ));
  };

  const rejectPost = (id) => {
    setPosts(posts.map(post =>
      post.id === id ? { ...post, status: "Rejected" } : post
    ));
  };

  const total = posts.length;
  const approved = posts.filter(p => p.status === "Approved").length;
  const rejected = posts.filter(p => p.status === "Rejected").length;
  const pending = posts.filter(p => p.status === "Pending").length;

  return (
    <div style={{fontFamily:"Arial", padding:"40px"}}>

      <h1>Content Moderation Dashboard</h1>

      <h2>Moderation Statistics</h2>
      <p>Total Posts: {total}</p>
      <p>Approved: {approved}</p>
      <p>Rejected: {rejected}</p>
      <p>Pending: {pending}</p>

      <hr/>

      <h2>Reported Content</h2>

      {posts.map(post => (
        <div key={post.id} style={{
          border:"1px solid #ccc",
          padding:"15px",
          marginBottom:"10px"
        }}>
          <p>{post.text}</p>
          <p>Status: <b>{post.status}</b></p>

          <button onClick={() => approvePost(post.id)}>
            Approve
          </button>

          <button
            style={{marginLeft:"10px"}}
            onClick={() => rejectPost(post.id)}
          >
            Reject
          </button>
        </div>
      ))}

    </div>
  );
}

export default App;