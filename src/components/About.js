export default function About() {
  return (
    <section id="about" className="bg-white">
      <div className="container">
        <div className="about-row">
          <div className="about-visual">
            <img src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=450&fit=crop" alt="宠物美容师工作中" loading="lazy" />
          </div>
          <div className="about-text">
            <div className="tag" style={{ marginBottom: 12 }}>About Us</div>
            <h2>用心呵护每一只毛孩子</h2>
            <p>萌爪宠物洗护馆成立于2018年，由一群热爱动物的专业宠物美容师创立。我们相信，每一只宠物都值得被温柔对待。</p>
            <p>我们始终坚持使用全天然、无刺激的进口洗护产品，所有美容师均持有专业资质证书，并定期接受培训，确保为您的宝贝提供最安全、最舒适的洗护体验。</p>
            <ul className="about-features">
              <li>持证专业美容师团队</li>
              <li>全天然进口洗护产品</li>
              <li>独立洗护空间，一宠一消毒</li>
              <li>温馨舒适的环境，减少宠物应激</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}