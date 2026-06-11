const reviews = [
  { stars: "⭐⭐⭐⭐⭐", text: "第一次带我家柯基来洗护，美容师非常耐心，洗完后毛发蓬松柔软，还有淡淡的清香，宝贝开心我也开心！", avatar: "🐕", name: "小李妈妈", tag: "柯基家长" },
  { stars: "⭐⭐⭐⭐⭐", text: "我家猫咪特别胆小，之前去别的地方都很抗拒。但这里的环境让猫咪很放松，店员也特别温柔专业，以后就认定这家了！", avatar: "🐱", name: "艾米的主人", tag: "英短家长" },
  { stars: "⭐⭐⭐⭐⭐", text: "造型师手艺超赞！给我家泰迪剪了一个超可爱的造型，路上回头率爆表。价格也很合理，推荐给所有养宠物的朋友。", avatar: "🐩", name: "豆豆爸", tag: "泰迪家长" },
];
export default function Testimonials() {
  return (
    <section id="testimonials">
      <div className="container">
        <div className="section-header">
          <div className="tag">Reviews</div>
          <h2>家长们这样说</h2>
          <p>来自真实用户的暖心评价</p>
        </div>
        <div className="testimonials-grid">
          {reviews.map((r, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-stars">{r.stars}</div>
              <p>&ldquo;{r.text}&rdquo;</p>
              <div className="testimonial-author">
                <div className="avatar">{r.avatar}</div>
                <div>
                  <strong>{r.name}</strong>
                  <span style={{ color: "var(--text-light)", fontSize: "0.85rem" }}> — {r.tag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
