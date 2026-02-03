import "./Blogs.css";

const blogPosts = [
  {
    id: 1,
    title: "How to Stay Consistent as a Developer",
    image: "https://images.unsplash.com/photo-1522199710521-72d69614c702",
    description:
      "Consistency beats motivation. Here are simple habits that keep you improving every day.",
  },
  {
    id: 2,
    title: "Why Clean Code Matters",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    description:
      "Clean code makes you faster, more confident, and more employable. Let’s break it down.",
  },
  {
    id: 3,
    title: "React Tips You Should Know",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    description:
      "Small improvements in your React workflow can save hours. These tips will help you level up.",
  },
];

export default function Blog() {
  return (
    <section className="blog">
      <h2 className="blog-title">Latest Blog Posts</h2>

      <div className="blog-grid">
        {blogPosts.map((post) => (
          <div className="blog-card" key={post.id}>
            <img src={post.image} alt={post.title} className="blog-img" />

            <div className="blog-content">
              <h3>{post.title}</h3>
              <p>{post.description}</p>
              <button className="blog-btn">Read More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
