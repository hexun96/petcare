const services = [
  { icon: "🛁", title: "基础洗护", desc: "天然香波深层清洁、护毛素滋养、耳部清洁、指甲修剪，让宝贝清爽干净。" },
  { icon: "✂️", title: "精致美容", desc: "专业造型修剪、品种标准装、创意造型，让您的宝贝成为最靓的仔。" },
  { icon: "💆", title: "SPA 护理", desc: "精油按摩、深层毛发护理、臭氧杀菌、足部护理，给毛孩子极致的放松体验。" },
  { icon: "🦷", title: "口腔护理", desc: "专业洁牙、口腔检查、去除牙结石，守护宝贝的口腔健康。" },
  { icon: "🏠", title: "上门服务", desc: "不方便出门？我们携带专业设备上门服务，让宝贝在家也能享受专业洗护。" },
  { icon: "🎀", title: "宠物寄养", desc: "独立豪华猫狗别墅，24小时监控看护，每日遛弯互动，让您出行无忧。" },
];
export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="section-header">
          <div className="tag">Services</div>
          <h2>我们的服务项目</h2>
          <p>从基础清洁到精致美容，每一项服务都用心对待</p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <span className="service-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
