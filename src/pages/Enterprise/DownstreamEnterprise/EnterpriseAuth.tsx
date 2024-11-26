import { useEffect, useState } from "react";
import EnterpriseAuthStore from "./store/EnterpriseAuthStore";
import { useLocalObservable, observer } from "mobx-react-lite";
import styles from './EnterpriseAuth.less';
import { Button, Input, message, Image, Drawer, Radio, Space } from 'antd';
import zhoupu_logo from '@/assets/img/zhoupu_logo.png';
import type { RadioChangeEvent } from 'antd';
import { getHashParams } from "@/utils/stringUtil";
import { CheckCircleOutlined } from '@ant-design/icons';

export default observer(() => {

    const store = useLocalObservable(() => new EnterpriseAuthStore());
    const {
        account,
        pwd,
        tenants,
        authBindSuccess,
        hashParams,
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
            if (success) {
                store.getTenantList((tenants: Tenant[]) => {
                    if (tenants?.length === 0) {
                        message.error('获取账号失败，请稍后再试～');
                    } else if (tenants?.length === 1) {
                        store.setCurrentTenant(tenants[0]);
                        store.authBind((success: boolean) => {
                            if (success) {
                                message.success('授权成功～');
                            }
                        });
                    } else {
                        setOpen(true);
                    }
                });
            } else {
                message.error('授权失败，请稍后重试～');
            }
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

        const hashParams = getHashParams();
        store.setHashParams(hashParams);

        return () => {
            // 必须删除相关元素，否则再次mount多次调用 initAliyunCaptcha 会导致多次回调 captchaVerifyCallback
            document.getElementById('aliyunCaptcha-mask')?.remove();
            document.getElementById('aliyunCaptcha-window-popup')?.remove();
        };
    }, []);

    const onRadioSelect = (e: RadioChangeEvent) => {
        console.log('radio checked', e.target.value);
        setSelectAccount(e.target.value);

        const find = tenants.find((i: Tenant) => i.id === e.target.value);
        if (find) {
            store.setCurrentTenant(find);
        } else {
            message.error('该账号不可选！');
        }
    };

    const onLoginPress = () => {
        if (account?.length !== 11) {
            message.error('请输入正确手机号！');
            return;
        }
        if (!pwd?.length) {
            message.error('请输入密码!');
            return;
        }
        const openButton =
            document.getElementById(
                'captcha-button',
            );
        openButton?.click();
    }

    if (authBindSuccess) {
        return (
            <div className={styles.successContainer}>
                <CheckCircleOutlined style={{ fontSize: 32, color: '#666' }} />
                <p className={styles.successTxt}>授权成功</p>
            </div>
        );
    }

    return (
        <div className={styles.loginPage}>
            <Image
                width={180}
                style={{ marginTop: 96 }}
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
                        if (txt?.length > 11) {
                            return;
                        }
                        store.setAccount(txt);
                    }}
                />
            </div>

            <div className={styles.codeRow}>
                <span className={styles.label}>密码</span>
                <Input
                    placeholder='请输入登陆密码'
                    maxLength={12}
                    bordered={false}
                    // type='number'
                    value={pwd}
                    type='password'
                    onChange={(e: any) => {
                        const txt = e.nativeEvent.target.value;
                        store.setPwd(txt);
                    }}
                />
            </div>

            <p className={styles.tipsTxt}>
                授权后即可与
                <span>{hashParams?.sgName || '--'}</span>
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
                <Radio.Group onChange={onRadioSelect} value={selectAccount}>
                <Space direction="vertical">
                    {tenants?.map((item: Tenant) => {
                        return (
                            <Radio key={item.id} value={item.id}>{item.id}(${item.name})</Radio>
                        );
                    })}
                </Space>
                </Radio.Group>

                <Button
                    className={styles.confirmSelect}
                    type='primary'
                    size={'middle'}
                    block
                    onClick={() => {
                        store.authBind((success: boolean) => {
                            if (success) {
                                setOpen(false);
                                message.success('授权成功～');
                            }
                        });
                    }}
                >
                    确定
                </Button>
            </Drawer>
        </div>
    );
});
