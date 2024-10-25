import { useEffect, useState } from "react";
import EnterpriseAuthStore from "./store/EnterpriseAuthStore";
import { useLocalObservable, observer } from "mobx-react-lite";
import styles from './EnterpriseAuth.less';
import { Button, Input, message, Image, Drawer, Radio, Space } from 'antd';
import zhoupu_logo from '@/assets/img/zhoupu_logo.png';
import type { RadioChangeEvent } from 'antd';

export default observer(() => {

    const store = useLocalObservable(() => new EnterpriseAuthStore());
    const {
        account,
        pwd,
    } = store;

    const [open, setOpen] = useState<boolean>(false);

    const [selectAccount, setSelectAccount] = useState<number>(0);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    let captcha;

    const getInstance = (instance: any) => {
        captcha = instance;
    };

    const captchaVerifyCallback = async (captchaVerifyParam: string) => {
        let captchaResult = true;
        const params = JSON.parse(captchaVerifyParam);
        await store.login(params, (success: boolean) => {
            captchaResult = success;
        });
        return {
            captchaResult,
        };
    };

    // 验证通过后调用
    const onBizResultCallback = (bizResult: any) => {
        console.log('onBizResultCallback', bizResult);
    };

    useEffect(() => {
        // @ts-ignore
        initAliyunCaptcha({
            SceneId: 'sl39y6m3', // 场景ID。通过步骤一添加验证场景后，您可以在验证码场景列表，获取该场景的场景ID
            prefix: '18lrxn', // 身份标。开通阿里云验证码2.0后，您可以在控制台概览页面的实例基本信息卡片区域，获取身份标
            mode: 'popup', // 验证码模式。embed表示要集成的验证码模式为嵌入式。无需修改
            button: '#captcha-button', // 触发验证码弹窗的元素。button表示单击登录按钮后，触发captchaVerifyCallback函数。您可以根据实际使用的元素修改element的值
            captchaVerifyCallback: captchaVerifyCallback, // 业务请求(带验证码校验)回调函数，无需修改
            onBizResultCallback: onBizResultCallback, // 业务请求结果回调函数，无需修改
            getInstance: getInstance, // 绑定验证码实例函数，无需修改
            slideStyle: {
                width: 360,
                height: 40,
            }, // 滑块验证码样式，支持自定义宽度和高度，单位为px。其中，width最小值为320 px
            language: 'cn', // 验证码语言类型，支持简体中文（cn）、繁体中文（tw）、英文（en）
            immediate: false, // 完成验证后，是否立即发送验证请求（调用captchaVerifyCallback函数）
            region: 'cn', //验证码示例所属地区，支持中国内地（cn）、新加坡（sgp）
        });

        return () => {
            // 必须删除相关元素，否则再次mount多次调用 initAliyunCaptcha 会导致多次回调 captchaVerifyCallback
            document.getElementById('aliyunCaptcha-mask')?.remove();
            document.getElementById('aliyunCaptcha-window-popup')?.remove();
        };
    }, []);

    const onChange = (e: RadioChangeEvent) => {
        console.log('radio checked', e.target.value);
        setSelectAccount(e.target.value);
    };

    const onLoginPress = () => {
        // setOpen(true);
        if (account?.length !== 11) {
            message.error('请输入正确手机号！');
            return;
        }
        const openButton =
            document.getElementById(
                'captcha-button',
            );
        openButton?.click();
    }

    return (
        <div className={styles.loginPage}>
            <p className={styles.titleTxt}>企业互联授权</p>

            <Image
                width={160}
                style={{ marginTop: 32 }}
                src={zhoupu_logo}
                preview={false}
            />

            <div className={styles.phoneRow}>
                <span className={styles.label}>手机号</span>
                <Input
                    placeholder='请输入老板手机号'
                    maxLength={11}
                    bordered={false}
                    type='number'
                    value={account}
                    onChange={(e: any) => {
                        const txt = e.nativeEvent.target.value;
                        console.log(`## 账号 txt=${txt}`);
                        if (txt?.length > 11) {
                            return;
                        }
                        store.setAccount(txt);
                    }}
                />
            </div>

            <div className={styles.codeRow}>
                <span className={styles.label}>验证码</span>
                <Input
                    placeholder='请输入登陆密码'
                    maxLength={12}
                    bordered={false}
                    // type='number'
                    value={pwd}
                    onChange={(e: any) => {
                        const txt = e.nativeEvent.target.value;
                        console.log(`## 密码 txt=${txt}`);
                        store.setPwd(txt);
                    }}
                />
            </div>

            <p className={styles.tipsTxt}>
                授权后即可与
                <span>五得利面粉集团有限公司</span>
                互联
            </p>

            <Button
                className={styles.login}
                type='primary'
                size={'middle'}
                block
                onClick={onLoginPress}
            >
                确定授权
            </Button>

            <div id='captcha-button'></div>

            <Drawer
                title="请选择授权账户"
                placement={'bottom'}
                closable={false}
                onClose={() => {
                    setOpen(false);
                }}
                open={open}
                key={'bottom'}
                destroyOnClose={true}
            >
                <Radio.Group onChange={onChange} value={selectAccount}>
                <Space direction="vertical">
                    <Radio value={1}>南京高盛阳光科技（100000012）</Radio>
                    <Radio value={2}>南京高盛阳光科技（100000013）</Radio>
                    <Radio value={3}>南京高盛阳光科技（100000014）</Radio>
                </Space>
                </Radio.Group>

                <Button
                    className={styles.confirmSelect}
                    type='primary'
                    size={'middle'}
                    block
                    onClick={onLoginPress}
                >
                    确定
                </Button>
            </Drawer>
        </div>
    );
});
