'use client';
import { Breadcrumb, Avatar, Table, Button } from "antd";
import Link from "next/link";

export default function Profile() {
  const dataTable = [
    { key: "1", label: "Email", value: "tepan@gmail.com" },
    { key: "2", label: "Phone", value: "+62 857 7000 2971" },
    { key: "3", label: "Address", value: "Jakarta, Indonesia" },
    { key: "4", label: "Joined", value: "September 2025" },
  ];

  const columns = [
    {
      title: "Field",
      dataIndex: "label",
      key: "label",
      width: "30%",
    },
    {
      title: "Details",
      dataIndex: "value",
      key: "value",
    }
  ];

  return (
    <>
      <Breadcrumb
        style={{
          padding: "16px 24px",
          background: "#f5f6fa",
          marginBottom: 20,
        }}
      >
        <Breadcrumb.Item>
          <Link href="/">Home</Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>Profile</Breadcrumb.Item>
      </Breadcrumb>

      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <Avatar size={80} src="minion.jpeg" />
        <h2 style={{ marginTop: 12, marginBottom: 4 }}>Tepan</h2>
        <p style={{ color: "gray" }}>Frontend Developer</p>
      </div>

      <Table
        dataSource={dataTable}
        columns={columns}
        pagination={false}
        bordered
        style={{ maxWidth: 600, margin: "0 auto" }}
      />

      <div style={{ textAlign: "center", marginTop: 16 }}>
        <Button type="primary">
          Edit Profile
        </Button>
      </div>
    </>
  );
}
