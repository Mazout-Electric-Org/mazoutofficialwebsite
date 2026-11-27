import SEO from "@/components/SEO";
import EvcLayout, { useEvcLang, wa } from "./evcharm/EvcLayout";
import { EVC_BLOGS, evcJsonLd, evcSocial } from "./evcharm/seo";
import { POSTS, PostCard } from "./evcharm/posts";
import { useScrollToHash } from "./evcharm/useScrollToHash";

const EvCharmBlogs = () => {
  const L = useEvcLang();
  const { t } = L;
  useScrollToHash();

  return (
    <EvcLayout page="blogs" lang={L}>
      <SEO
        title={EVC_BLOGS.title}
        description={EVC_BLOGS.description}
        path={EVC_BLOGS.path}
        keywords={EVC_BLOGS.keywords}
        jsonLd={evcJsonLd(EVC_BLOGS)}
        og={evcSocial(EVC_BLOGS)}
      />
      <section className="page-head">
        <div className="wrap">
          <h1>{t("bp.h1", "Blogs")}</h1>
          <p className="intro">
            {t("bp.intro", "Simple, practical reads on caring for, repairing, buying and selling electric scooters.")}
          </p>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="posts">
            {POSTS.map((p) => (
              <PostCard key={p.id} post={p} lang={L} onBlogsPage />
            ))}
          </div>
          <div className="cta-band" style={{ marginTop: "4rem" }}>
            <div>
              <h3>{t("bp.cta.h", "Need help with your EV?")}</h3>
              <p>{t("bp.cta.p", "Send your question on WhatsApp and we'll get back to you.")}</p>
            </div>
            <a className="btn btn-main" href={wa("Hi EV Charm, I have a question")} target="_blank" rel="noopener noreferrer">
              {t("btn.chat", "Chat on WhatsApp")}
            </a>
          </div>
        </div>
      </section>
    </EvcLayout>
  );
};

export default EvCharmBlogs;
