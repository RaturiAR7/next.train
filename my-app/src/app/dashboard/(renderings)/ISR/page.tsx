import { PostType } from "@/constants/types";

async function getPosts() {
  console.log("Fetching posts at:", new Date().toISOString());
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: { revalidate: 10 }, // Revalidate every 60 seconds  ///Incremental Static Generation
  });
  return res.json();
}
const Dashboard = async () => {
  const posts = await getPosts();
  return (
    <div>
      {posts?.map((post: PostType) => {
        return (
          <div key={post.title}>
            <h3>{post.userId}</h3>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Dashboard;
