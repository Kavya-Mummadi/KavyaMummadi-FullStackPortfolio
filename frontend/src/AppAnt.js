import React, { useEffect, useState } from 'react';
import 'antd/dist/reset.css';
import { Row, Col, Card, Button, Modal, Form, Input, Space, Typography } from 'antd';
const { Title, Text } = Typography;

export default function AppAnt(){
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(()=>{ async function f(){ try{ setLoading(true); const r=await fetch('https://jsonplaceholder.typicode.com/users'); const d=await r.json(); setUsers(d); }catch(e){}finally{setLoading(false);} } f(); },[]);

  function openEdit(user){ setEditingUser(user); setModalOpen(true); }
  function close(){ setModalOpen(false); setEditingUser(null); }
  function onFinish(values){ // update user in parent state
    setUsers(prev=> prev.map(u => u.id === editingUser.id ? { ...u, ...values } : u));
    close();
  }

  return (
    <div style={{padding:24, maxWidth:1200, margin:'24px auto'}}>
      <Title level={2} style={{textAlign:'center'}}>User Profiles — Advanced (Ant Design)</Title>
      <Text type="secondary">Responsive grid, edit modal, and lifted state.</Text>

      <div style={{marginTop:18}}>
        <Row gutter={[16,16]}>
          {users.map(user => (
            <Col key={user.id} xs={24} sm={12} md={8} lg={6}>
              <Card hoverable actions={[<Button type="link" onClick={()=>openEdit(user)}>Edit</Button>]}> 
                <Card.Meta
                  avatar={<img alt="avatar" src={`https://avatars.dicebear.com/v2/avataaars/${encodeURIComponent(user.username)}.svg?options[mood][]=happy`} style={{width:64,height:64,borderRadius:8}} />}
                  title={<strong>{user.name}</strong>}
                  description={<div><div>{user.email}</div><div style={{color:'#888'}}>@{user.username} · {user.company?.name}</div></div>}
                />
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      <Modal title={editingUser ? `Edit ${editingUser.name}` : 'Edit user'} open={modalOpen} onCancel={close} footer={null}>
        {editingUser && (
          <Form layout="vertical" initialValues={{ name: editingUser.name, email: editingUser.email, username: editingUser.username }} onFinish={onFinish}>
            <Form.Item label="Name" name="name" rules={[{required:true}]}> <Input/> </Form.Item>
            <Form.Item label="Username" name="username" rules={[{required:true}]}> <Input/> </Form.Item>
            <Form.Item label="Email" name="email" rules={[{required:true, type:'email'}]}> <Input/> </Form.Item>
            <Form.Item>
              <Space>
                <Button onClick={close}>Cancel</Button>
                <Button type="primary" htmlType="submit">Save</Button>
              </Space>
            </Form.Item>
          </Form>
        )}
      </Modal>
    </div>
  );
}
