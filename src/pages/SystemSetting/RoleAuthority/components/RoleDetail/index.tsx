import { Form, Input, Tabs } from 'antd';

const RoleDetail = () => {
    return (
        <Form>
            <Form.Item
                label='角色名称'
                name=''
                rules={[{ required: true, message: '请填写角色名称' }]}
            >
                <Input
                    autoComplete='off'
                    style={{ width: 270, height: 26 }}
                    placeholder='请输入'
                ></Input>
            </Form.Item>
            <div>
                {/* <Radio.Group value={size} onChange={onChange} style={{ marginBottom: 16 }}>
                    <Radio.Button value='small'>Small</Radio.Button>
                    <Radio.Button value='middle'>Middle</Radio.Button>
                    <Radio.Button value='large'>Large</Radio.Button>
                </Radio.Group> */}
                <Tabs
                    tabPosition='left'
                    items={new Array(3).fill(null).map((_, i) => {
                        const id = String(i + 1);
                        return {
                            label: `Tab ${id}`,
                            key: id,
                            children: `Content of Tab ${id}`,
                        };
                    })}
                />
            </div>
        </Form>
    );
};

export default RoleDetail;
