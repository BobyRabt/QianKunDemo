import styles from './index.less';
import { IconFont } from '@/components';
import cn from 'classnames';

type Props = {
    logout: () => void;
    isSinger: boolean;
};

const DropContent = ({ logout, isSinger }: Props) => {

    return (
        <div className={styles.dropContent}>
            {isSinger && <div className={cn(styles.flex, styles.padding6)}>
                <IconFont type='icon-qiehuangongsi' />
                <a className={cn(styles.textNormal, styles.cursor)} href='https://singer-plus.zhoupudata.com/' target='_blank'>
                    切换旗舰版
                </a>
            </div>}

            {isSinger && <div style={{ height: 1, backgroundColor: '#f0f0f0', marginTop: 10, marginBottom: 10, }}/>}

            <div className={cn(styles.flex, styles.padding6)}>
                <IconFont type='icon-tuichu' />
                <span className={cn(styles.textNormal, styles.cursor)} onClick={logout}>
                    退出登录
                </span>
            </div>
        </div>
    );
};

export default DropContent;
