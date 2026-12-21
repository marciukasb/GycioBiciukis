import type { BlogPost } from "@/app/types/BlogPost";
import PostCard from "./PostCard";
import WidePostCard from "./WidePostCard";
import styles from "./PostGrid.module.scss";

// One or two tiles would leave most of the row empty, so short lists use full-width cards
const MIN_TILES = 3;

const PostGrid = ({ posts }: { posts: BlogPost[] }) => {
  if (posts.length < MIN_TILES) {
    return (
      <div className={styles.rows}>
        {posts.map(post => (
          <WidePostCard key={post.slug} post={post} />
        ))}
      </div>
    );
  }
  return (
    <div className={styles.grid}>
      {posts.map(post => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  );
};

export default PostGrid;
