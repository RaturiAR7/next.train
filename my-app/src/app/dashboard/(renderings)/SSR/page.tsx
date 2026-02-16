import ClientComp from "@/components/ClientComp";
import { PostType } from "@/constants/types";

export const dynamic = "force-dynamic"; ////Make the whole route SSR from statc
async function getPosts() {
  console.log("Fetching posts at:", new Date().toISOString());
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "no-store",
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
            <ClientComp post={post} />
          </div>
        );
      })}
    </div>
  );
};

export default Dashboard;
