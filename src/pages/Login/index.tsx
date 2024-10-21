import GlobalStore from '@/store/GlobalStore';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Checkbox, Form, Input, message } from 'antd';
import { observer } from 'mobx-react-lite';
import { useEffect } from 'react';
import { history } from 'umi';
import styles from './index.less';
import LoginStore from './store/LoginStore';
import UserInfoStore from '@/store/UserInfoStore';
import * as Storage from '@/utils/storage';

message.config({
    top: 200,
    duration: 2,
    maxCount: 3,
    rtl: false,
    prefixCls: '',
});

const Login = observer(() => {
    const [form] = Form.useForm();
    const { countDownTime, loginLoading } = LoginStore;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    let captcha;

    const getInstance = (instance: any) => {
        captcha = instance;
    };

    const captchaVerifyCallback = async (captchaVerifyParam: string) => {
        let captchaResult = true;
        const params = JSON.parse(captchaVerifyParam);
        await LoginStore.getShortCode(params, (success: boolean) => {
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
                width: 440,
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

    const onLoginClick = () => {
        if (LoginStore.phone?.length !== 11) {
            message.error('请输入正确手机号！');
            return;
        }
        if (LoginStore.shortCode?.length !== 6) {
            message.error('请输入正确验证码');
            return;
        }
        form.validateFields()
            .then(() => {
                LoginStore.login((success: boolean) => {
                    if (success) {
                        LoginStore.stopLoop();

                        LoginStore.getTenantList((tenants: Tenant[]) => {
                            if (tenants?.length) {
                                UserInfoStore.setTenant(tenants[0]);
                                LoginStore.getUserInfo((userInfo: UserInfo | null) => {
                                    if (userInfo) {
                                        Storage.save('userInfo', JSON.stringify(userInfo));
                                        UserInfoStore.setUserInfo(userInfo);

                                        setTimeout(() => {
                                            history.replace({
                                                pathname: '/home',
                                            });
                                        }, 300);
                                    } else {
                                        message.error('获取用户信息失败');
                                    }
                                });
                            } else {
                                message.error('无可用账号');
                            }
                        });
                    } else {
                        message.error('登录失败，请稍后再试！');
                    }
                });
            })
            .catch((e) => {
                console.log(e);
            });
    };

    return (
        <Form form={form}>
            <div className={styles.container}>
                <div className={styles.banner}>
                    <img src={''} />
                </div>
                <div className={styles.contentWrapper}>
                    <div className={styles.loginContainer}>
                        <div className={styles.loginForm}>
                            <div className={styles.title}>您好</div>
                            <div className={styles.title}>欢迎登录总部运营中心</div>
                            <Form.Item
                                label=''
                                name='phone'
                                className={styles.marginTop}
                                rules={[
                                    {
                                        required: true,
                                        validateTrigger: 'onBlur',
                                        validator(rule, value) {
                                            if (!value) {
                                                return Promise.reject(new Error('请输入手机号'));
                                            }
                                            return Promise.resolve();
                                        },
                                    },
                                ]}
                            >
                                <Input
                                    placeholder='请输入手机号'
                                    prefix={<UserOutlined className={styles.icon} />}
                                    autoComplete='off'
                                    onChange={(e) => {
                                        LoginStore.setPhone(e.target.value);
                                    }}
                                />
                            </Form.Item>
                            <Form.Item
                                label=''
                                name='password'
                                rules={[{ required: true, message: '请输入验证码' }]}
                            >
                                <Input
                                    placeholder='请输入验证码'
                                    prefix={<LockOutlined className={styles.icon} />}
                                    autoComplete='off'
                                    suffix={
                                        <>
                                            <Button
                                                className={styles.codeButtom}
                                                onClick={() => {
                                                    if (countDownTime === 0) {
                                                        if (LoginStore.phone?.length !== 11) {
                                                            message.error('请输入正确手机号！');
                                                            return;
                                                        }
                                                        const openButton =
                                                            document.getElementById(
                                                                'captcha-button',
                                                            );
                                                        openButton?.click();
                                                    }
                                                }}
                                            >
                                                {countDownTime !== 0
                                                    ? `(${countDownTime})秒后重新发送`
                                                    : '获取验证码'}
                                            </Button>
                                            <div id='captcha-button'></div>
                                        </>
                                    }
                                    maxLength={6}
                                    onChange={(e) => {
                                        LoginStore.setShortCode(e.target.value);
                                    }}
                                />
                            </Form.Item>
                            <div id='captcha-element'></div>
                            <Button type='primary' onClick={onLoginClick} loading={loginLoading}>
                                登录
                            </Button>
                            <div className={styles.remember}>
                                <Form.Item
                                    noStyle
                                    name='read'
                                    valuePropName='checked'
                                    rules={[
                                        {
                                            required: true,
                                            validator(rule, value) {
                                                if (!value) {
                                                    message.error('请勾选阅读并同意');
                                                    return Promise.reject(
                                                        new Error('请勾选阅读并同意'),
                                                    );
                                                }
                                                return Promise.resolve();
                                            },
                                        },
                                    ]}
                                >
                                    <Checkbox>
                                        已阅读并同意
                                        <a
                                            href='/singer-pc/singer_user_protocol.html'
                                            target='_blank'
                                            className={styles.link}
                                        >
                                            《舟谱数据用户使用协议》
                                        </a>
                                        <a
                                            href='/singer-pc/singer_privacy_protocol.html'
                                            target='_blank'
                                            className={styles.link}
                                        >
                                            《舟谱数据隐私政策》
                                        </a>
                                    </Checkbox>
                                </Form.Item>
                            </div>
                        </div>
                    </div>
                    <div className={styles.footerWrapper}>
                        <span>关于舟谱 | 联系我们 | 舟谱数据技术南京有限公司 </span>
                        <span>版权所有 ©2020-2025 苏公网安备 32011402011031号 </span>
                    </div>
                </div>
            </div>
        </Form>
    );
});

export default Login;
