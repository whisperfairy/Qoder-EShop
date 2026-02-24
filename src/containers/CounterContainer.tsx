import React from 'react';
import { Card, Button, Space, Typography, Alert } from 'antd';
import { PlusOutlined, MinusOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '../types/hooks';
import { increment, decrement, incrementAsync } from '../actions';

const { Title, Text } = Typography;

/**
 * Counter Container Component
 * Demonstrates Redux-Observable integration with TypeScript and Ant Design
 */
const CounterContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  
  // Select state from Redux store
  const count = useAppSelector((state) => state.counter.count);
  const loading = useAppSelector((state) => state.counter.loading);
  const error = useAppSelector((state) => state.counter.error);

  // Event handlers
  const handleIncrement = () => {
    dispatch(increment());
  };

  const handleDecrement = () => {
    dispatch(decrement());
  };

  const handleIncrementAsync = () => {
    dispatch(incrementAsync(1000));
  };

  return (
    <div style={{ padding: '40px', minHeight: '100vh', background: '#f0f2f5' }}>
      <Card
        style={{ maxWidth: 600, margin: '0 auto' }}
        title={
          <Title level={2} style={{ margin: 0 }}>
            Redux-Observable 计数器示例
          </Title>
        }
      >
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          {/* Display Count */}
          <div style={{ textAlign: 'center' }}>
            <Text type="secondary">当前计数</Text>
            <Title level={1} style={{ fontSize: '72px', margin: '10px 0' }}>
              {count}
            </Title>
          </div>

          {/* Error Display */}
          {error && (
            <Alert
              message="错误"
              description={error}
              type="error"
              showIcon
              closable
            />
          )}

          {/* Action Buttons */}
          <Space style={{ width: '100%', justifyContent: 'center' }} size="middle">
            <Button
              size="large"
              icon={<MinusOutlined />}
              onClick={handleDecrement}
            >
              减少
            </Button>

            <Button
              type="primary"
              size="large"
              icon={<PlusOutlined />}
              onClick={handleIncrement}
            >
              增加
            </Button>

            <Button
              type="primary"
              size="large"
              icon={<ClockCircleOutlined />}
              onClick={handleIncrementAsync}
              loading={loading}
              disabled={loading}
            >
              异步增加 (Epic)
            </Button>
          </Space>

          {/* Description */}
          <Alert
            message="使用说明"
            description={
              <div>
                <p>• 点击"增加"或"减少"按钮可立即更新计数</p>
                <p>• 点击"异步增加 (Epic)"将触发 Redux-Observable epic</p>
                <p>• Epic 会模拟 1 秒延迟后增加计数</p>
              </div>
            }
            type="info"
            showIcon
          />
        </Space>
      </Card>
    </div>
  );
};

export default CounterContainer;
