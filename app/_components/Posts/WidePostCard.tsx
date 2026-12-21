import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/app/types/BlogPost";
import PostMeta from "./PostMeta";
import styles from "./WidePostCard.module.scss";

const WidePostCard = ({ post }: { post: BlogPost }) => {
  const href = `/irasai/${post.slug}`;
  return (
    <article className={`${styles.wide} ${post.thumbnail ? "" : styles.wideNoImage}`}>
      {post.thumbnail && (
        <Link href={href} className={styles.wide__image} tabIndex={-1}>
          <Image src={post.thumbnail} alt={post.title} fill sizes="(min-width: 920px) 200px, 96px" />
        </Link>
      )}
      <div className={styles.wide__body}>
        <h3 className={styles.wide__title}>
          <Link href={href}>{post.title}</Link>
        </h3>
        {post.summary && <p className={styles.wide__summary}>{post.summary}</p>}
        <PostMeta post={post} />
        <Link href={href} className={styles.wide__more}>
          Skaityti →
        </Link>
      </div>
    </article>
  );
};

export default WidePostCard;
