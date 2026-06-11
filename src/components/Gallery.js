const images = [
  "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=300&h=300&fit=crop",
];
export default function Gallery() {
  return (
    <section id="gallery" className="bg-white">
      <div className="container">
        <div className="section-header">
          <div className="tag">Gallery</div>
          <h2>可爱的毛孩子们</h2>
          <p>每一张笑脸都是我们最大的动力</p>
        </div>
        <div className="gallery-grid">
          {images.map((src, i) => (
            <div className="gallery-item" key={i}>
              <img src={src} alt="可爱宠物" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}