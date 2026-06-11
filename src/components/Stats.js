const stats = [
  { num: "5000+", label: "服务毛孩子" },
  { num: "8", label: "年专业经验" },
  { num: "99%", label: "家长好评率" },
  { num: "全天然", label: "进口洗护产品" },
];
export default function Stats() {
  return (
    <div className="stats">
      {stats.map((s, i) => (
        <div className="stat-item" key={i}>
          <div className="stat-num">{s.num}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
