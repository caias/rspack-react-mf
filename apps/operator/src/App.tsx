import React, { Suspense, lazy } from 'react';
import { AntButton, DashboardOutlined } from '@mfe/shared-ui';
import { ConfigProvider, Spin } from 'antd';

// Lazy load remote component
const RemoteApp = lazy(() => import('admin/RemoteApp'));

const App: React.FC = () => {
  const [showRemote, setShowRemote] = React.useState(false);

  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#1890ff' } }}>
      <div style={{ padding: '24px' }}>
        <h1>Operator Host App (Port 3000)</h1>
        <AntButton
          type="primary"
          icon={<DashboardOutlined />}
          onClick={() => setShowRemote(!showRemote)}
        >
          Toggle Remote Component
        </AntButton>

        {showRemote && (
          <div style={{ marginTop: '24px', border: '2px dashed #ccc', padding: '16px' }}>
            <Suspense fallback={<Spin size="large" />}>
              <RemoteApp />
            </Suspense>
          </div>
        )}
      </div>
    </ConfigProvider>
  );
};

export default App;
