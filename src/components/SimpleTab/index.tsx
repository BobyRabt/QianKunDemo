import { useState, useEffect } from "react";
import styles from './index.less';

export type Tab = {
    label: string;
    value: any;
}

type Props = {
    tabs: Tab[];
    onChange: (selected: Tab) => void;
    itemWidth?: number;
    selectColor?: string;
    selectTextColor?: string;
    unselectTextColor?: string;
    tabIndex: number;
}

const DEFAULT_ITEM_WIDTH = 74;

export default (props: Props) => {
    const { tabs, onChange, itemWidth, selectColor, selectTextColor, unselectTextColor, tabIndex } = props;
    const iWidth = itemWidth || DEFAULT_ITEM_WIDTH;
    const [currentIndex, setCurrentIndex] = useState<number>(tabIndex);

    useEffect(() => {
        setCurrentIndex(tabIndex);
    }, [tabIndex]);

    return (
        <div className={styles.container} style={{ width: tabs?.length ? tabs.length * iWidth : 0 }}>
            <div style={{
                width: iWidth,
                height: 2,
                backgroundColor: selectColor || '#1876ff',
                position: 'absolute',
                bottom: 0,
                left: currentIndex * iWidth,
                transition: 'left 0.3s',
            }}/>

            {tabs?.map((item, index) => {
                return (
                    <div key={`${item}-${index}`} style={{
                        width: iWidth,
                        height: 36,
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 1,
                        cursor: 'pointer',
                    }} onClick={() => {
                        setCurrentIndex(index);
                        onChange?.(item);
                    }}>
                        <span style={{
                            fontSize: 13,
                            color: currentIndex === index ? (selectTextColor || '#1876ff') : (unselectTextColor || '#333333'),
                            transition: 'color 0.3s',
                            padding: 0,
                            margin: 0,
                        }}>{item.label}</span>
                    </div>
                );
            })}
        </div>
    );
}