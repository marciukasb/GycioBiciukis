import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/app/types/BlogPost";
import PostMeta from "./PostMeta";
import styles from "./PostCard.module.scss";

const PostCard = ({ post }: { post: BlogPost }) => {
  const href = `/irasai/${post.slug}`;
  return (
    <article className={styles.card}>
      {post.thumbnail && (
        <div className={styles.card__image}>
          <Image src={post.thumbnail} alt="" fill sizes="(min-width: 920px) 300px, 100vw" />
        </div>
      )}
      <div className={styles.card__body}>
        <h3 className={styles.card__title}>
          <Link href={href} className="cardLink">{post.title}</Link>
        </h3>
        {!post.thumbnail && post.summary && <p className={styles.card__summary}>{post.summary}</p>}
        <PostMeta post={post} />
      </div>
    </article>
  );
};

export default PostCard;
