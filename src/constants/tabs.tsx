import ChannelManagement from '@/pages/Enterprise/ChannelManagement';
import DownstreamEnterprise from '@/pages/Enterprise/DownstreamEnterprise';
import GoodsManagement from '@/pages/Enterprise/GoodsManagement';

export const allTabs: Tab[] = [
    {
        label: '下游企业',
        key: 'DownstreamEnterprise',
        component: DownstreamEnterprise,
    },
    {
        label: '商品管理',
        key: 'GoodsManagement',
        component: GoodsManagement,
    },
    {
        label: '渠道管理',
        key: 'ChannelManagement',
        component: ChannelManagement,
    },
];
