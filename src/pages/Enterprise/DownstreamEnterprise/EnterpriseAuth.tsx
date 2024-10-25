import { useEffect, useState } from "react";
import EnterpriseAuthStore from "./store/EnterpriseAuthStore";
import { useLocalObservable } from "mobx-react-lite";
import styles from './EnterpriseAuth.less';
import { Button, Input, message, Image } from 'antd';
import zhoupu_logo from '@/assets/img/zhoupu_logo.png';

export default () => {

    const store = useLocalObservable(() => new EnterpriseAuthStore());
    const {
        account,
        pwd,
    } = store;

    const onLoginPress = () => {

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
        </div>
    );
}