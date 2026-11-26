import { Link } from "react-router-dom";
import { BLOGS_PATH, type EvcLang } from "./EvcLayout";
import post1 from "@/assets/evcharm/blog/post-1.svg";
import post2 from "@/assets/evcharm/blog/post-2.svg";
import post3 from "@/assets/evcharm/blog/post-3.svg";
import post4 from "@/assets/evcharm/blog/post-4.svg";
import post5 from "@/assets/evcharm/blog/post-5.svg";
import post6 from "@/assets/evcharm/blog/post-6.svg";

export const POSTS = [
  { id: 1, img: post1, alt: "Illustration: battery charging habits", title: "5 habits that make your EV battery last longer", desc: "Simple charging habits that save you money.", mins: 3 },
  { id: 2, img: post2, alt: "Illustration: checking a used scooter", title: "Buying a used e-scooter? Check these first", desc: "What to look at before you pay.", mins: 4 },
  { id: 3, img: post3, alt: "Illustration: scooter not starting", title: "Scooter not starting? 4 common reasons", desc: "Quick checks you can do at home.", mins: 3 },
  { id: 4, img: post4, alt: "Illustration: repair or replace a battery", title: "Replace the battery or repair it?", desc: "When a repair is enough and when a new pack makes sense.", mins: 5 },
  { id: 5, img: post5, alt: "Illustration: selling a scooter", title: "Selling your old e-scooter? Do this first", desc: "Simple prep to get a better price.", mins: 3 },
  { id: 6, img: post6, alt: "Illustration: EV care in heat and rain", title: "EV care in summer heat and monsoon", desc: "Easy precautions for every season.", mins: 4 },
];

type Post = (typeof POSTS)[number];

export const PostCard = ({ post, lang, onBlogsPage }: { post: Post; lang: EvcLang; onBlogsPage?: boolean }) => {
  const { t, withLang } = lang;
  const inner = (
    <>
      <div className="thumb">
        <img src={post.img} alt={post.alt} width={320} height={200} loading="lazy" decoding="async" />
      </div>
      <h3>{t(`b${post.id}.t`, post.title)}</h3>
      <p>{t(`b${post.id}.p`, post.desc)}</p>
      <small>{t(`rm${post.mins}`, `${post.mins} min read`)}</small>
    </>
  );
  return onBlogsPage ? (
    <a className="post" id={`post-${post.id}`} href={`#post-${post.id}`}>
      {inner}
    </a>
  ) : (
    <Link className="post" to={withLang(BLOGS_PATH, `#post-${post.id}`)}>
      {inner}
    </Link>
  );
};
