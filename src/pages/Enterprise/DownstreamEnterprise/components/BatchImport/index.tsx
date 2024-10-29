import { UploadOutlined } from '@ant-design/icons';
import { Button, Upload } from 'antd';
import fileDownload from 'js-file-download';
import styles from './index.less';

const BatchImport = ({ store }) => {
    const templateURL =
        'https://xuanchuan-shipin.oss-cn-hangzhou.aliyuncs.com/singer-pc/%E4%B8%8B%E6%B8%B8%E4%BC%81%E4%B8%9A%E5%AF%BC%E5%85%A5%E6%A8%A1%E7%89%88.xlsx';

    const handleCustomRequest = async (options: { file: string | Blob }) => {
        const formData = new FormData();
        formData.append('file', options.file);
        store.importDownstreamEnterprise(formData);
    };

    return (
        <div className={styles.container}>
            <div className={styles.downloadTemplateTip}>
                <div className={styles.importTemplateTipInfo}>
                    导入说明：下载模板，填入下游企业信息
                </div>
                <Button
                    type='primary'
                    className={styles.download_btn}
                    onClick={() => {
                        fileDownload(templateURL, '下游企业导入模版');
                    }}
                >
                    下载文件模板
                </Button>
            </div>
            <div className={styles.uploadFileArea}>
                <Upload customRequest={handleCustomRequest} maxCount={1}>
                    <Button type='primary' className={styles.update_btn} icon={<UploadOutlined />}>
                        选择文件
                    </Button>
                </Upload>
            </div>
        </div>
    );
};

export default BatchImport;
