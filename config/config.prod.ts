import { defineConfig } from 'umi';

export default defineConfig({
    define: {
        env: 'prod',
        BASE_URL: 'https://singer-plus.zhoupudata.com',
        SINGER_ULTRA_URL: 'https://singer.zhoupudata.com',
        APP_CENTER_URL: 'https://app-center.zhoupu123.com',
        ZP_TV_URL: 'https://zp-tv.zhoupudata.com',
    },
});
