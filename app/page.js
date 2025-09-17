"use client";
import "antd/dist/reset.css";
import { Layout, Menu } from "antd";
import Link from "next/link";

const { Header, Content, Footer } = Layout;

const menuItems = [
  { key: "1", label: <Link href="/">Home</Link> },
  { key: "2", label: <Link href="/profile">Profile</Link> },
];

export default function Home() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          background: "#001529",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        }}
      >
        <Menu
          theme="dark"
          mode="horizontal"
          items={menuItems}
          style={{
            fontSize: "18px",
            fontWeight: "600",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        />
      </Header>

      <Content
        style={{
          padding: "40px 80px",
          background: "#f5f6fa",
          flex: "1",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            background: "#fff",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            minHeight: "70vh",
            textAlign: "center",
          }}
        >
          <h1 style={{ fontSize: "36px", marginBottom: "20px" }}>Home Page</h1>
          <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
            Welcome to the Home page. This is a sample application using Next.js
            and Ant Design.
          </p>

        </div>
      </Content>

      <Footer
        style={{
          textAlign: "center",
          background: "#86afed",
          color: "black",
          fontSize: "18px",
          fontWeight: "600",
          padding: "20px",
        }}
      >
        © 2025 Tepan. All Rights Reserved.
      </Footer>
    </Layout>
  );
}
