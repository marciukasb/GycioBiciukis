import { HERO_IMAGE, TAGLINE } from "@/app/_data/site";
import { assetPath } from "@/app/utils/assetPath";
import Logo from "../Logo/Logo";
import styles from "./Hero.module.scss";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.hero__frame}>
        <div
          className={styles.hero__photo}
          style={HERO_IMAGE ? ({ "--hero-image": `url(${assetPath(HERO_IMAGE)})` } as React.CSSProperties) : undefined}
        />
        <Logo size={230} className={styles.hero__logo} />
      </div>
      <h1 className={styles.hero__title}>{TAGLINE}</h1>
    </section>
  );
};

export default Hero;
