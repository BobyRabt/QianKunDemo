import { Button, Form, Input, message, Tabs, Tree, TreeProps } from 'antd';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect, useState } from 'react';
import styles from './index.less';
import RoleDetailStore from './store/RoleDetailStore';

const RoleDetail = observer((props) => {
    const { id } = props;
    const store = useLocalObservable(() => new RoleDetailStore());
    const { templatData, templateName, resourceIds } = store;
    const [form] = Form.useForm();
    const [checkedKeys, setCheckedKeys] = useState<React.Key[]>([]);
    const [curTabKey, setCurTabKey] = useState('1');

    useEffect(() => {
        if (id) {
            store.fetchTemplateData({});
            store.fetchRoleDetail({ id });
        } else {
            store.fetchTemplateData({});
        }
    }, []);

    useEffect(() => {
        setCheckedKeys(resourceIds);
    }, [resourceIds]);

    useEffect(() => {
        form.setFieldValue('templateName', templateName);
    }, [templateName]);

    const flatMenuId = (menus: any[]) => {
        let arr: any[] = [];
        let fn = function (menus: any[]) {
            if (Array.isArray(menus)) {
                // 判断是否是数组
                for (let i = 0; i < menus.length; i++) {
                    const item = menus[i];
                    arr.push(item.id);
                    if (item.children) {
                        fn(item.children);
                    }
                }
            }
        };
        fn(menus);
        return arr;
    };

    const onCheck: TreeProps['onCheck'] = (checkedKeysValue) => {
        const curItem = templatData?.filter((i) => i?.id === curTabKey);
        if (curItem) {
            //平铺当前树中所有子节点的id
            const idArr = flatMenuId(curItem[0]?.children);
            //去掉所有选中id数组中包含当前树的子节点的id
            const remain = checkedKeys.filter((item) => !idArr.includes(item));
            //拼接新的选中数组
            const newKeys = remain.concat(checkedKeysValue as React.Key[]);
            setCheckedKeys(newKeys as React.Key[]);
        }
    };

    const renderTree = (treeData) => {
        return (
            <Tree
                checkable
                defaultExpandAll
                onCheck={onCheck}
                checkedKeys={checkedKeys}
                treeData={treeData}
                fieldNames={{ title: 'name', key: 'id' }}
            />
        );
    };

    const handleSaveTemplate = () => {
        form.validateFields().then((res) => {
            const params = {
                templateName: res.templateName,
                resourceIds: checkedKeys,
            };
            if (id) {
                params.id = id;
            }
            store.saveTemplateData(params);
            message.success('保存成功');
            (window as any).closeTab({ key: 'RoleDetail' });
        });
    };

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <Form form={form}>
                    <Form.Item
                        label='角色名称'
                        name='templateName'
                        rules={[{ required: true, message: '请填写角色名称' }]}
                    >
                        <Input
                            autoComplete='off'
                            style={{ width: 270, height: 26 }}
                            placeholder='请输入'
                        ></Input>
                    </Form.Item>
                    <div className={styles.tabContainer}>
                        <Tabs
                            tabPosition='left'
                            onChange={(key) => {
                                setCurTabKey(key);
                            }}
                            items={templatData?.map((item) => {
                                return {
                                    label: item.name,
                                    key: item.id,
                                    children: item.children ? renderTree(item.children) : null,
                                };
                            })}
                        />
                    </div>
                </Form>
            </div>
            <div className={styles.footer}>
                <Button type='primary' onClick={handleSaveTemplate}>
                    保存并关闭
                </Button>
            </div>
        </div>
    );
});

export default RoleDetail;
