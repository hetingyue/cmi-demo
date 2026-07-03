import {
  AimOutlined,
  DashboardOutlined,
  FundOutlined,
  IdcardOutlined,
  RightOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { useIntl, history } from '@umijs/max';
import { Card, Col, Row, Statistic } from 'antd';
import React from 'react';
import './Welcome.css';

const MODULES = [
  {
    key: 'dashboard',
    icon: <DashboardOutlined />,
    titleId: 'pages.welcome.infoCard.dashboard.title',
    titleDefault: '运营数据看板',
    descId: 'pages.welcome.infoCard.dashboard.desc',
    descDefault: '多维度运营数据可视化，大屏决策、中屏运营、小屏执行三端联动。',
    path: '/dashboard/analysis',
    color: '#0a2540',
  },
  {
    key: 'customer',
    icon: <IdcardOutlined />,
    titleId: 'pages.welcome.infoCard.customer.title',
    titleDefault: '客户全景洞察',
    descId: 'pages.welcome.infoCard.customer.desc',
    descDefault: '构建国际要客全景视图，实现客户360°画像。',
    path: '/customer/insight',
    color: '#1a5c8a',
  },
  {
    key: 'market',
    icon: <FundOutlined />,
    titleId: 'pages.welcome.infoCard.market.title',
    titleDefault: '市场商机转化',
    descId: 'pages.welcome.infoCard.market.desc',
    descDefault: '智能市场洞察与商机管理，驱动全链路转化。',
    path: '/market/opportunity',
    color: '#2e7d32',
  },
  {
    key: 'operation',
    icon: <AimOutlined />,
    titleId: 'pages.welcome.infoCard.operation.title',
    titleDefault: '作战地图与任务调度',
    descId: 'pages.welcome.infoCard.operation.desc',
    descDefault: '作战地图可视化指挥，任务智能分派与进度追踪。',
    path: '/operation/map',
    color: '#c62828',
  },
];

const Welcome: React.FC = () => {
  const intl = useIntl();

  return (
    <PageContainer
      title={intl.formatMessage({
        id: 'pages.welcome.celebrationTitle',
        defaultMessage: '欢迎使用国际要客运营管理平台',
      })}
    >
      {/* Platform description */}
      <Card
        style={{ marginBottom: 24 }}
        styles={{ body: { padding: '32px 24px' } }}
      >
        <div style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto' }}>
          <h2
            style={{
              fontSize: 24,
              fontWeight: 600,
              color: '#0a2540',
              marginBottom: 12,
            }}
          >
            {intl.formatMessage({
              id: 'pages.welcome.celebrationTitle',
              defaultMessage: '欢迎使用国际要客运营管理平台',
            })}
          </h2>
          <p style={{ fontSize: 14, color: '#666', lineHeight: 1.8 }}>
            {intl.formatMessage({
              id: 'pages.welcome.alertMessage',
              defaultMessage: '数据汇聚 · 流程贯通 · 智能驱动 · 生态协同',
            })}
          </p>
        </div>
      </Card>

      {/* Key metrics */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        {[
          { label: '要客总数', value: 1286 },
          { label: '活跃商机', value: 356 },
          { label: '待办任务', value: 48 },
          { label: '本月营收（万元）', value: 8520 },
        ].map((metric) => (
          <Col xs={24} sm={12} lg={6} key={metric.label} style={{ marginBottom: 16 }}>
            <Card>
              <Statistic title={metric.label} value={metric.value} />
            </Card>
          </Col>
        ))}
      </Row>

      {/* Module cards */}
      <Row gutter={[16, 16]}>
        {MODULES.map((mod) => (
          <Col xs={24} sm={12} lg={6} key={mod.key}>
            <Card
              hoverable
              onClick={() => history.push(mod.path)}
              style={{ height: '100%', borderTop: `3px solid ${mod.color}` }}
            >
              <div style={{ fontSize: 32, color: mod.color, marginBottom: 16 }}>
                {mod.icon}
              </div>
              <h4 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
                {intl.formatMessage({
                  id: mod.titleId,
                  defaultMessage: mod.titleDefault,
                })}
              </h4>
              <p style={{ fontSize: 13, color: '#666', lineHeight: 1.6, marginBottom: 12 }}>
                {intl.formatMessage({
                  id: mod.descId,
                  defaultMessage: mod.descDefault,
                })}
              </p>
              <span style={{ fontSize: 13, color: mod.color }}>
                进入模块 <RightOutlined />
              </span>
            </Card>
          </Col>
        ))}
      </Row>
    </PageContainer>
  );
};

export default Welcome;
