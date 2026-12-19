"use client";

import Link from "next/link";
import picks from "../../data/recommendations.json";
import { trackEvent } from "../../lib/tracking";
import styles from "./Recommendations.module.css";
import ProductImage from "./ProductImage";

export default function Recommendations({ productId }) {
  const detailed = Boolean(productId);
  const products = detailed ? picks.filter((pick) => pick.id === productId) : picks;
  return (
    <section id="recommendations" className={`${styles.section} ${!detailed ? styles.collection : ""}`} aria-labelledby="recommendations-title">
      {detailed ? <Link className={styles.back} href="/recommendations">← All recommendations</Link> : null}
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>{detailed ? products[0]?.category : "Our product recommendations"}</p>
          <h1 id="recommendations-title">{detailed ? products[0]?.name : "Recommended by PriceVichar"}</h1>
          {!detailed && <p>Explore our picks, check the details and shop directly on Amazon.</p>}
        </div>
      </div>
      <div className={styles.products}>
        {products.map((pick, index) => (
          <article id={pick.id} className={`${styles.card} ${detailed ? styles.detail : ""}`} key={pick.id} style={{"--product-image-scale": pick.imageScale || 1}}>
            <div className={styles.media}>
              {!detailed && <span className={styles.pickLabel}>PriceVichar pick</span>}
              <Link href={`/recommendations/${pick.id}`} aria-label={`View details for ${pick.name}`}>
                <ProductImage src={pick.image} alt={`${pick.brand} ${pick.name}`} width="600" height="600" referrerPolicy="no-referrer" loading={detailed || index === 0 ? "eager" : "lazy"} />
              </Link>
            </div>
            <div className={styles.copy}>
              <span className={styles.badge}>{pick.category}</span>
              <p className={styles.brand}>{pick.brand}</p>
              <h2>{detailed ? pick.fullName || pick.name : <Link href={`/recommendations/${pick.id}`}>{pick.name}</Link>}</h2>
              {detailed && <p>{pick.description}</p>}
              {detailed && <ul className={styles.features}>{pick.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>}
              <div className={styles.actions}>
                <a className={`buy-btn ${styles.buy}`} href={pick.affiliateUrl} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackEvent("outbound_store_click", {productId: pick.id, productName: pick.name, category: pick.category, store: "Amazon", query: "recommendations"})}>
                  Check price on Amazon
                </a>
              </div>
              {!detailed ? <details className={styles.expander}>
                <summary>
                  <span>See all product details</span>
                  <span className={styles.expandIcon} aria-hidden="true">+</span>
                </summary>
                <div className={styles.expandedContent}>
                  <h3>{pick.fullName || pick.name}</h3>
                  <p>{pick.description}</p>
                  <h3>Features</h3>
                  <ul className={styles.features}>{pick.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <h3>Product specifications</h3>
                  <dl className={styles.specList}>{Object.entries(pick.specifications).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
                  <p className={styles.note}>Details are based on the seller&apos;s listing. Confirm the exact variant, contents, price and delivery on Amazon before ordering.</p>
                  <div className={styles.social} aria-label="PriceVichar social videos">
                    <span>PriceVichar videos:</span>
                    <a href={pick.youtubeUrl} target="_blank" rel="noopener noreferrer">YouTube ↗</a>
                    <a href={pick.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
                  </div>
                  {pick.video && <div className={styles.expandedVideo}>
                    <h3>Product video</h3>
                    <video controls playsInline preload="none" poster={pick.videoPoster} width="540" height="960" aria-label={`${pick.brand} ${pick.name} promotional video`}>
                      <source src={pick.video} type="video/mp4" />
                      Your browser does not support video playback.
                    </video>
                    <p className={styles.note}>AI-generated promotional video. Refer to the product photo and Amazon listing for exact packaging and details.</p>
                  </div>}
                  <Link className={styles.detailLink} href={`/recommendations/${pick.id}`}>Open full product page →</Link>
                </div>
              </details> : null}
              {detailed && <p className={styles.note}>Check the current price, selected variant, delivery and returns on Amazon before ordering.</p>}
              {detailed && <div className={styles.social} aria-label="PriceVichar social videos">
                <span>Watch our videos:</span>
                <a href={pick.youtubeUrl} target="_blank" rel="noopener noreferrer">YouTube ↗</a>
                <a href={pick.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
              </div>}
            </div>
            {detailed && <div className={styles.specs}>
              <h2>Product details</h2>
              <dl>{Object.entries(pick.specifications).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
              <p className={styles.note}>Details are based on the seller&apos;s listing. Confirm the exact size, finish and pack contents on Amazon.</p>
            </div>}
            {detailed && pick.video && <div className={styles.productVideo}>
              <h2>Watch the product video</h2>
              <video controls playsInline preload="none" poster={pick.videoPoster} width="540" height="960" aria-label={`${pick.brand} ${pick.name} promotional video`}>
                <source src={pick.video} type="video/mp4" />
                Your browser does not support video playback.
              </video>
              <p className={styles.note}>AI-generated promotional video. Refer to the product photo and Amazon listing for exact packaging and details.</p>
            </div>}
          </article>
        ))}
      </div>
      <p className={styles.disclosure}>As an Amazon Associate, we earn from qualifying purchases. <Link href="/disclosure">Affiliate disclosure</Link></p>
    </section>
  );
}
