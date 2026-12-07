import { useState, KeyboardEvent } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const { initialData, sorting } = props;
    const [items, setItems] = useState<IItem[]>(initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editValue, setEditValue] = useState<string>('');

    const sortedItems = [...items].sort((a, b) => {
        return sorting === 'ASC' ? a.id - b.id : b.id - a.id;
    });

    const handleDoubleClick = (item: IItem) => {
        setEditingId(item.id);
        setEditValue(item.name);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, id: number) => {
        if (e.key === 'Enter') {
            setItems(
                items.map((item) =>
                    item.id === id ? { ...item, name: editValue } : item,
                ),
            );
            setEditingId(null);
        } else if (e.key === 'Escape') {
            setEditingId(null);
        }
    };

    return (
        <div>
            <ul>
                {sortedItems.map((item) => (
                    <li key={item.id}>
                        {editingId === item.id ? (
                            <input
                                type="text"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                onKeyDown={(e) => handleKeyDown(e, item.id)}
                                autoFocus
                            />
                        ) : (
                            <span onClick={() => handleDoubleClick(item)}>
                                {item.name}
                            </span>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
