import { DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
    arrayMove,
    SortableContext,
    useSortable,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Table, TableProps } from 'antd';
import { useEffect, useState } from 'react';
import { Resizable, ResizableProps } from 'react-resizable';

// 定义数据类型
interface DataType {
    key: string;
    name: string;
    age: number;
    address: string;
    children?: DataType[];
}

// 定义列类型
type ColumnType = TableProps<DataType>['columns'][number] & {
    onHeaderCell?: (column: ColumnType) => {
        width: number;
        onResize: (e: React.SyntheticEvent, data: { size: { width: number } }) => void;
    };
};

// 定义组件的 Props
interface BaseTableProps extends TableProps<any> {
    isRowDragable?: boolean;
    columns: ColumnType[];
    dataSource: DataType[];
}

// 自定义可拖拽列宽的表头单元格
const ResizableTitle: React.FC<ResizableProps & { children: React.ReactNode }> = (props) => {
    const { onResize, width, children, ...restProps } = props;

    if (!width) {
        return <th {...restProps}>{children}</th>;
    }

    return (
        <Resizable
            width={width}
            height={0}
            onResize={onResize}
            draggableOpts={{ enableUserSelectHack: false }}
        >
            <th {...restProps}>{children}</th>
        </Resizable>
    );
};

// 自定义可拖拽行
const DraggableRow = ({ id, ...props }: { id: string; [key: string]: any }) => {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
        id,
    });

    const style: React.CSSProperties = {
        ...props.style,
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return <tr {...props} ref={setNodeRef} style={style} {...attributes} {...listeners} />;
};

// 递归更新父列宽度
const updateParentColumnsWidth = (columns: ColumnType[]): ColumnType[] => {
    return columns.map((col): ColumnType => {
        if (col.children) {
            const updatedChildren = updateParentColumnsWidth(col.children);
            const totalWidth = updatedChildren.reduce((sum, child) => sum + (child.width || 0), 0);
            return {
                ...col,
                width: totalWidth,
                children: updatedChildren,
            };
        }
        return col;
    });
};

// 递归处理多级表头
const processColumns = (
    columns: ColumnType[],
    handleResize: (path: number[]) => any,
    currentPath: number[] = [],
): ColumnType[] => {
    return columns.map((col, index): ColumnType => {
        const newPath = [...currentPath, index];
        if (col.children) {
            return {
                ...col,
                children: processColumns(col.children, handleResize, newPath),
            };
        }
        return {
            ...col,
            onCell: (record: { rowSpan: any }) => {
                if (!record.rowSpan) {
                    return {
                        rowSpan: 0,
                    };
                }
                return {
                    rowSpan: record.rowSpan,
                };
            },
            onHeaderCell: (column: ColumnType) => ({
                width: column.width || 100,
                onResize: handleResize(newPath),
            }),
        };
    });
};

const BaseTable: React.FC<BaseTableProps> = ({
    isRowDragable = false,
    columns,
    dataSource,
    ...restProps
}) => {
    const [tableData, setTableData] = useState<DataType[]>(dataSource);
    const [tableColumns, setTableColumns] = useState<ColumnType[]>(columns);

    useEffect(() => {
        setTableData(dataSource);
    }, [dataSource]);

    // 处理行拖拽
    const handleDragEnd = ({ active, over }: DragEndEvent) => {
        if (active.id !== over?.id) {
            setTableData((prev) => {
                const activeIndex = prev.findIndex((item) => item.key === active.id);
                const overIndex = prev.findIndex((item) => item.key === over?.id);
                return arrayMove(prev, activeIndex, overIndex);
            });
        }
    };

    // 处理列宽拖拽
    const handleResize =
        (path: number[]) =>
        (e: React.SyntheticEvent, { size }: { size: { width: number } }) => {
            const updateColumnWidth = (cols: ColumnType[]): ColumnType[] => {
                const newCols = [...cols];
                let currentLevel = newCols;

                for (let i = 0; i < path.length - 1; i++) {
                    currentLevel = currentLevel[path[i]].children || [];
                }

                const lastIndex = path[path.length - 1];
                currentLevel[lastIndex] = {
                    ...currentLevel[lastIndex],
                    width: size.width,
                };
                return newCols;
            };

            const updatedColumns = updateColumnWidth(tableColumns);
            const withParentWidth = updateParentColumnsWidth(updatedColumns);
            setTableColumns(withParentWidth);
        };

    // 递归处理多级表头
    const mergedColumns = processColumns(tableColumns, handleResize);

    // 自定义渲染表头
    const components = {
        header: {
            cell: ResizableTitle,
        },
        body: {
            row: DraggableRow,
        },
    };

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 1,
            },
        }),
    );

    return isRowDragable ? (
        <DndContext
            sensors={sensors}
            modifiers={[restrictToVerticalAxis]}
            onDragEnd={handleDragEnd}
        >
            <SortableContext
                items={tableData.map((item) => item.key)}
                strategy={verticalListSortingStrategy}
            >
                <Table
                    columns={mergedColumns}
                    dataSource={tableData}
                    components={components}
                    rowKey='key'
                    pagination={false}
                    bordered
                    {...restProps}
                />
            </SortableContext>
        </DndContext>
    ) : (
        <Table
            columns={mergedColumns}
            dataSource={tableData}
            components={components}
            rowKey='key'
            pagination={false}
            bordered
            {...restProps}
        />
    );
};

export default BaseTable;
