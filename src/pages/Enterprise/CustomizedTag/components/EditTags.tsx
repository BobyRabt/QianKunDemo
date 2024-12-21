import { PlusOutlined } from '@ant-design/icons';
import { Flex, Input, InputRef, Tag, Tooltip } from 'antd';
import { observer } from 'mobx-react-lite';
import { Ref, useEffect, useImperativeHandle, useRef, useState } from 'react';

type Tabs = {
    id?: number;
    sgId?: number;
    tagValue: string;
};

const EditTags = (props: { tags: Tabs[] }, ref: Ref<unknown> | undefined) => {
    const { tags: tagValues = [] } = props;
    const [tags, setTags] = useState<Tabs[]>(tagValues);
    const [inputVisible, setInputVisible] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const inputRef = useRef<InputRef>(null);

    useEffect(() => {
        if (inputVisible) {
            inputRef.current?.focus();
        }
    }, [inputVisible]);

    const getTags = () => tags;

    useImperativeHandle(ref, () => ({
        getTags,
    }));

    const handleClose = (removedTag: string) => {
        const newTags = tags.filter((tag) => tag.tagValue !== removedTag);
        setTags(newTags);
    };

    const showInput = () => {
        setInputVisible(true);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    const handleInputConfirm = () => {
        let hasExit = false;
        tags.forEach((item) => {
            if (item.tagValue === inputValue) {
                hasExit = true;
            }
        });

        if (inputValue && !hasExit) {
            const newTag = {
                tagValue: inputValue,
            };
            setTags([...tags, newTag]);
        }
        setInputVisible(false);
        setInputValue('');
    };

    const tagPlusStyle: React.CSSProperties = {
        height: 22,
        borderStyle: 'dashed',
    };

    return (
        <Flex gap='4px 0' wrap justify={'flex-start'}>
            {tags && tags.length
                ? tags?.map<React.ReactNode>((tag) => {
                      const isLongTag = tag.tagValue.length > 20;
                      const tagElem = (
                          <Tag
                              key={tag.tagValue}
                              closable={true}
                              style={{ userSelect: 'none' }}
                              onClose={() => handleClose(tag.tagValue)}
                          >
                              <span>
                                  {isLongTag ? `${tag.tagValue.slice(0, 20)}...` : tag.tagValue}
                              </span>
                          </Tag>
                      );
                      return isLongTag ? (
                          <Tooltip title={tag.tagValue} key={tag.tagValue}>
                              {tagElem}
                          </Tooltip>
                      ) : (
                          tagElem
                      );
                  })
                : null}
            {inputVisible ? (
                <Input
                    ref={inputRef}
                    type='text'
                    size='small'
                    value={inputValue}
                    onChange={handleInputChange}
                    onBlur={handleInputConfirm}
                    onPressEnter={handleInputConfirm}
                />
            ) : (
                <Tag style={tagPlusStyle} icon={<PlusOutlined />} onClick={showInput}></Tag>
            )}
        </Flex>
    );
};

export default observer(EditTags, { forwardRef: true });
