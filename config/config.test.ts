import { defineConfig } from 'umi';
console.log('test.config配置文件AUTH_SPHERE', AUTH_SPHERE);

export default defineConfig({
    define: {
        env: 'test',
        BASE_URL: 'https://test4-singer-plus.sobeter.com',
        APP_CENTER_URL: 'https://test-app-center.sobeter.com',
        AUTH_SPHERE: 'https://test4-auth-sphere.sobeter.com',
    },
});
