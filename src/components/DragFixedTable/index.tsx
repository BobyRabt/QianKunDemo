import { request } from '@/utils/request';
import { HolderOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SyntheticListenerMap } from '@dnd-kit/core/dist/hooks/utilities';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
    arrayMove,
    SortableContext,
    useSortable,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Button, RowProps, Switch, Table, Tooltip } from 'antd';
import { TableRowSelection } from 'antd/es/table/interface';
import { cloneDeep } from 'lodash';
import { observer } from 'mobx-react-lite';
import React, { useContext, useEffect, useImperativeHandle, useMemo, useState } from 'react';

interface DataType {
    name: string;
    field: string[];
    fixed: boolean;
    selected: boolean;
    sortNum: number;
}

interface RowContextProps {
    setActivatorNodeRef?: (element: HTMLElement | null) => void;
    listeners?: SyntheticListenerMap;
}

const RowContext = React.createContext<RowContextProps>({});

// 自定义可拖拽按钮
const DragHandle: React.FC = () => {
    const { setActivatorNodeRef, listeners } = useContext(RowContext);
    return (
        <Button
            type='text'
            size='small'
            icon={<HolderOutlined />}
            style={{ cursor: 'move' }}
            ref={setActivatorNodeRef}
            {...listeners}
        />
    );
};

// 自定义可拖拽行
const DraggableRow: React.FC<RowProps> = (props) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        setActivatorNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: props['data-row-key'] });

    const style: React.CSSProperties = {
        ...props.style,
        transform: CSS.Translate.toString(transform),
        transition,
        ...(isDragging ? { position: 'relative', zIndex: 9999 } : {}),
    };

    const contextValue = useMemo<RowContextProps>(
        () => ({ setActivatorNodeRef, listeners }),
        [setActivatorNodeRef, listeners],
    );

    return (
        <RowContext.Provider value={contextValue}>
            <tr {...props} ref={setNodeRef} style={style} {...attributes} />
        </RowContext.Provider>
    );
};

interface DragFixedTableProps {
    type: string;
    [key: string]: any; // 允许传递其他任意属性
}

const DragFixedTable: React.FC<DragFixedTableProps> = ({ type, ...restProps }, ref) => {
    const [tableData, setTableData] = useState<DataType[]>([]);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

    useImperativeHandle(ref, () => ({
        getColumns: () => tableData,
    }));

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 1,
            },
        }),
    );

    const columns = [
        {
            title: '排序',
            dataIndex: 'index',
            key: 'index',
            render: (text: any, record: any, index: number) => {
                return index + 1;
            },
        },
        {
            title: '列名称',
            dataIndex: 'name',
            key: 'name',
            render: (text: any, record: any) => {
                if (record.children && record.children.length) {
                    return <span>{text}</span>;
                }
                return text;
            },
        },
        {
            title: (
                <span>
                    冻结列
                    <Tooltip
                        trigger='hover'
                        placement='top'
                        title='冻结列将固定展示在页面最左侧，建议最多设置5项'
                    >
                        <span style={{ marginLeft: 3, fontSize: 13 }}>
                            <QuestionCircleOutlined />
                        </span>
                    </Tooltip>
                </span>
            ),
            dataIndex: 'fixed',
            key: 'fixed',
            render: (text: any, record: any) => {
                return record.children?.length ? null : (
                    <>
                        <Switch
                            defaultChecked={text}
                            onChange={(checked) => {
                                record.fixed = checked;
                            }}
                        />
                    </>
                );
            },
        },
        {
            title: '调整顺序',
            dataIndex: 'order',
            align: 'center',
            key: 'order',
            render: () => <DragHandle />,
        },
    ];

    const getTableHeader = async () => {
        const { code, data } = await request('apiQueryCustomColumn', { type });
        if (code === 0 && data) {
            const { columnList } = data;
            const selectedKeys = columnList
                .filter((item: { selected: boolean }) => item.selected)
                .map((item: { sortNum: number }) => item.sortNum);
            setTableData(columnList);
            setSelectedRowKeys(selectedKeys);
        }
    };

    useEffect(() => {
        if (type) {
            getTableHeader();
        }
    }, [type]);

    // 处理行拖拽
    const handleDragEnd = ({ active, over }: DragEndEvent) => {
        if (active.id !== over?.id) {
            setTableData((prev) => {
                const activeIndex = prev.findIndex((item) => item.sortNum === active.id);
                const overIndex = prev.findIndex((item) => item.sortNum === over?.id);
                return arrayMove(prev, activeIndex, overIndex);
            });
        }
    };

    // 处理行选择
    const rowSelection: TableRowSelection<any> = {
        selectedRowKeys,
        onChange: (newSelectedRowKeys: React.Key[]) => {
            const newData = cloneDeep(tableData);
            newData.forEach((item) => {
                if (newSelectedRowKeys.includes(item.sortNum)) {
                    item.selected = true;
                } else {
                    item.selected = false;
                }
            });
            setTableData(newData);
            setSelectedRowKeys(newSelectedRowKeys);
        },
    };

    return (
        <DndContext
            sensors={sensors}
            modifiers={[restrictToVerticalAxis]}
            onDragEnd={handleDragEnd}
        >
            <SortableContext
                items={tableData.map((item) => item.sortNum)}
                strategy={verticalListSortingStrategy}
            >
                <div className='base-table' style={{ width: '100%' }}>
                    <Table
                        columns={columns}
                        dataSource={tableData}
                        components={{ body: { row: DraggableRow } }}
                        rowKey='sortNum'
                        rowSelection={rowSelection}
                        pagination={false}
                        bordered
                        {...restProps}
                    />
                </div>
            </SortableContext>
        </DndContext>
    );
};

export default observer(DragFixedTable, { forwardRef: true });
