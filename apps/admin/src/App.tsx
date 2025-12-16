import React from 'react';
import { AntButton, UserOutlined } from '@mfe/shared-ui';
import { ConfigProvider } from 'antd';

const App: React.FC = () => {
  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#00b96b' } }}>
      <div style={{ padding: '24px' }}>
        <h1>Admin Remote App (Port 3002)</h1>
        <AntButton type="primary" icon={<UserOutlined />}>
          Admin Button
        </AntButton>
      </div>
    </ConfigProvider>
  );
};

export default App;
