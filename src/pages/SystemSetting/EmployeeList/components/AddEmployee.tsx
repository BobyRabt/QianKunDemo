import { Form, Input, Select } from 'antd';
import { observer } from 'mobx-react-lite';
import { useEffect, useImperativeHandle } from 'react';

const AddEmployee = (props: { roleList: any; userInfo: any }, ref: any) => {
    const { roleList, userInfo } = props;
    const [form] = Form.useForm();

    useImperativeHandle(
        ref,
        () => {
            return {
                form,
            };
        },
        [],
    );

    useEffect(() => {
        form.setFieldsValue({
            realName: userInfo?.realName,
            jobNumber: userInfo?.jobNumber,
            phone: userInfo?.phone,
            resourceTemplateIdList: userInfo?.resourceTemplateList?.map(
                (item: { id: number }) => item.id,
            ),
        });
    }, [userInfo]);

    return (
        <Form
            form={form}
            clearOnDestroy={true}
            layout='horizontal'
            labelCol={{ span: 6 }}
            wrapperCol={{ span: 20 }}
            style={{ width: '90%' }}
        >
            <Form.Item
                label='员工名称'
                name='realName'
                rules={[{ required: true, message: '请填写员工名称' }]}
            >
                <Input
                    autoComplete='off'
                    style={{ width: 270, height: 26 }}
                    placeholder='请输入'
                ></Input>
            </Form.Item>
            <Form.Item label='编号' name='jobNumber'>
                <Input
                    autoComplete='off'
                    style={{ width: 270, height: 26 }}
                    placeholder='请输入'
                ></Input>
            </Form.Item>
            <Form.Item
                label='手机号（登陆号）'
                name='phone'
                rules={[{ required: true, message: '请填写手机号' }]}
            >
                <Input
                    autoComplete='off'
                    style={{ width: 270, height: 26 }}
                    placeholder='请输入'
                    disabled={!!userInfo}
                ></Input>
            </Form.Item>
            <Form.Item
                label='角色'
                name='resourceTemplateIdList'
                rules={[{ required: true, message: '请选择角色' }]}
            >
                <Select
                    allowClear
                    style={{ width: 270, height: 28 }}
                    mode='multiple'
                    notFoundContent={null}
                    options={roleList}
                    fieldNames={{ label: 'templateName', value: 'id' }}
                />
            </Form.Item>
        </Form>
    );
};

export default observer(AddEmployee, { forwardRef: true });
