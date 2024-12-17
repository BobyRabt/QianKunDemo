import { Form, Input, Select } from 'antd';

const AddEmployee = () => {
    const [form] = Form.useForm();

    return (
        <Form
            form={form}
            clearOnDestroy={true}
            layout='horizontal'
            labelCol={{ span: 6 }}
            wrapperCol={{ span: 18 }}
        >
            <Form.Item
                label='员工名称'
                name=''
                rules={[{ required: true, message: '请填写员工名称' }]}
            >
                <Input
                    autoComplete='off'
                    style={{ width: 270, height: 26 }}
                    placeholder='请输入'
                ></Input>
            </Form.Item>
            <Form.Item label='编号' name=''>
                <Input
                    autoComplete='off'
                    style={{ width: 270, height: 26 }}
                    placeholder='请输入'
                ></Input>
            </Form.Item>
            <Form.Item
                label='手机号（登陆号）'
                name=''
                rules={[{ required: true, message: '请填写手机号' }]}
            >
                <Input
                    autoComplete='off'
                    style={{ width: 270, height: 26 }}
                    placeholder='请输入'
                ></Input>
            </Form.Item>
            <Form.Item label='角色' name='' rules={[{ required: true, message: '请选择角色' }]}>
                <Select
                    allowClear
                    showSearch
                    mode='multiple'
                    optionFilterProp='label'
                    optionLabelProp='label'
                    notFoundContent={null}
                    options={[]}
                    autoClearSearchValue={false}
                    filterOption={(input, option) =>
                        (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                    }
                />
            </Form.Item>
        </Form>
    );
};

export default AddEmployee;
