import React from 'react';
import { AntButton, AntTable, UserOutlined } from '@mfe/shared-ui';
import type { TableProps } from 'antd/es/table';

interface DataType {
  key: string;
  name: string;
  age: number;
  address: string;
}

const RemoteApp: React.FC = () => {
  const columns: TableProps<DataType>['columns'] = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age',
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
    },
  ];

  const data: DataType[] = [
    {
      key: '1',
      name: 'John Doe',
      age: 32,
      address: 'New York',
    },
    {
      key: '2',
      name: 'Jane Smith',
      age: 28,
      address: 'San Francisco',
    },
  ];

  return (
    <div>
      <h2>Remote Component from Admin</h2>
      <AntButton type="primary" icon={<UserOutlined />}>
        Remote Button
      </AntButton>
      <AntTable columns={columns} dataSource={data} style={{ marginTop: 16 }} />
    </div>
  );
};

export default RemoteApp;
