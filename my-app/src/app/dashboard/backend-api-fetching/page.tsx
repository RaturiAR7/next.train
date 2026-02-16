export const dynamic = "force-dynamic"; ////Make the whole route SSR from statc
async function getPosts() {
  console.log("Fetching posts at:", new Date().toISOString());
  const res = await fetch("http://localhost:3000/api/users/1", {
    cache: "no-store",
  });
  return res.json();
}
const Dashboard = async () => {
  const message = await getPosts();
  return <div>{message}</div>;
};

export default Dashboard;
