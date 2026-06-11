const plans = [
  {
    icon: "🐶", title: "小型犬洗护", price: "98", featured: false,
    features: ["深层清洁 + 护毛", "耳部清洁", "指甲修剪", "肛门腺清理", "基础造型修剪"],
  },
  {
    icon: "🐕", title: "中大型犬洗护", price: "168", featured: true,
    features: ["深层清洁 + 护毛", "耳部清洁 + 拔耳毛", "指甲修剪 + 足部护理", "肛门腺清理", "全身造型修剪", "SPA精油按摩"],
  },
  {
    icon: "🐱", title: "猫咪专属洗护", price: "128", featured: false,
    features: ["猫咪专用低敏香波", "轻柔吹干（低噪音）", "指甲修剪", "耳部清洁", "梳毛去浮毛"],
  },
];
export default function Pricing() {
  return (
    <section id="pricing">
      <div className="container">
        <div className="section-header">
          <div className="tag">Pricing</div>
          <h2>透明价格 · 放心消费</h2>
          <p>所有价格明码标价，无隐形消费</p>
        </div>
        <div className="pricing-grid">
          {plans.map((p, i) => (
            <div className={`price-card${p.featured ? " featured" : ""}`} key={i}>
              {p.featured && <div className="featured-badge">🔥 最受欢迎</div>}
              <span className="price-icon">{p.icon}</span>
              <h3>{p.title}</h3>
              <div className="price">¥{p.price}<small>/次</small></div>
              <ul className="price-features">
                {p.features.map((f, j) => <li key={j}>{f}</li>)}
              </ul>
              <a href="#contact" className="btn-price">预约此套餐</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
