"use client";

import { PostType } from "@/constants/types";
import { useEffect, useState } from "react";

const Dashboard = () => {
  const [posts, setPosts] = useState<PostType[]>();

  useEffect(() => {
    const fetchData = async () => {
      console.log("Fetching posts at:", new Date().toISOString());
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
      console.log(data);
      setPosts(data);
    };
    fetchData();
  }, []);

  return (
    <div>
      {posts?.map((post: PostType) => {
        return (
          <div key={post.title}>
            <h3>{post.userId}</h3>
            <h2>{post.title}</h2>
          </div>
        );
      })}
    </div>
  );
};

export default Dashboard;
