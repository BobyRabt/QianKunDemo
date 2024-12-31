import { LoadableApp, loadMicroApp, MicroApp, ObjectType } from 'qiankun';

export function useMicroApp() {
    // 维护一个 appMap，作为应用实例缓存
    const appMap: { [k: string]: MicroApp } = {};

    // 封装 loadMicroApp 方法，加点料
    const loadApp = (app: LoadableApp<ObjectType>) => {
        // 加载子应用前，出现加载进度条
        // NProgress.start();
        // 调用 loadMicroApp 方法，传入参数
        const newApp = loadMicroApp(app);
        // 将新的微应用实例存入 appMap
        appMap[app.name] = newApp;
        // 应用加载结束或错误时，关闭加载进度条
        newApp.mountPromise.then(() => {
            // NProgress.done();
        });
        // .catch(() => NProgress.done());
    };

    // 返回 appMap 和 loadApp
    return {
        loadApp,
        appMap,
    };
}
