import "./globals.css";

export const metadata = {
  title: "萌爪宠物洗护馆 - 给您家宝贝最温柔的呵护",
  description: "专业宠物美容师团队，使用全天然进口洗护产品",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
