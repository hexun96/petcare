export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-text">
          <div className="hero-badge">🌟 新店开业 · 首单8折</div>
          <h1>给您家<span className="accent">毛孩子</span><br />最温柔的洗护体验</h1>
          <p>专业宠物美容师团队，使用全天然进口洗护产品，让每一只宠物都能享受最舒适、最安全的洗护时光。</p>
          <div className="hero-btns">
            <a href="#pricing" className="btn-primary">查看套餐</a>
            <a href="#contact" className="btn-outline">立即预约</a>
          </div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&h=450&fit=crop" alt="可爱的狗狗在洗澡" loading="lazy" />
        </div>
      </div>
    </section>
  );
}