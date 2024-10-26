import { defineConfig } from 'umi';

export default defineConfig({
    define: {
        env: 'prd',
        BASE_URL: 'https://singer-plus.zhoupudata.com',
        APP_CENTER_URL: 'https://app-center.zhoupu123.com',
        AUTH_SPHERE: 'https://auth-sphere.zhoupudata.com',
    },
});
