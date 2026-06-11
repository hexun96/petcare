"use client";
export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("预约已提交！我们会尽快与您联系确认。\n感谢您选择萌爪洗护馆 🐾");
    e.target.reset();
  };
  return (
    <section id="contact" className="bg-white">
      <div className="container">
        <div className="section-header">
          <div className="tag">Contact</div>
          <h2>联系我们</h2>
          <p>预约洗护或任何问题，随时联系我们</p>
        </div>
        <div className="contact-row">
          <div className="contact-info">
            <h3>店铺信息</h3>
            <div className="contact-item"><span className="ci-icon">📍</span><span>上海市浦东新区萌宠路168号</span></div>
            <div className="contact-item"><span className="ci-icon">📞</span><span>400-888-6789</span></div>
            <div className="contact-item"><span className="ci-icon">📧</span><span>hello@mengzhua-pet.com</span></div>
            <div className="contact-item"><span className="ci-icon">🕐</span><span>周一至周日 9:00 - 20:00</span></div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group"><input type="text" placeholder="您的姓名" required /></div>
            <div className="form-group"><input type="tel" placeholder="手机号码" required /></div>
            <div className="form-group"><input type="text" placeholder="宠物品种（如：柯基、英短）" /></div>
            <div className="form-group"><textarea placeholder="留言内容（如：预约时间、特殊需求等）"></textarea></div>
            <button type="submit" className="btn-submit">提交预约</button>
          </form>
        </div>
      </div>
    </section>
  );
}
