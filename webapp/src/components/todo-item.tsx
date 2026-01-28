"use client";

import { useState } from "react";
import { Trash2, CheckCircle2, Circle, Loader2 } from "lucide-react";
import axios from "axios";

interface Todo {
    id: number;
    title: string;
    is_complete: boolean;
}

interface TodoItemProps {
    todo: Todo;
    onChange: () => void;
}

export function TodoItem({ todo, onChange }: TodoItemProps) {
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(todo.title);

    const toggleComplete = async () => {
        setLoading(true);
        try {
            await axios.patch(`/api/todos/${todo.id}`, {
                is_complete: !todo.is_complete,
            });
            onChange();
        } catch (error) {
            console.error("Failed to update todo", error);
        } finally {
            setLoading(false);
        }
    };

    const deleteTodo = async () => {
        if (!confirm("Are you sure?")) return;
        setLoading(true);
        try {
            await axios.delete(`/api/todos/${todo.id}`);
            onChange();
        } catch (error) {
            console.error("Failed to delete todo", error);
        } finally {
            setLoading(false);
        }
    };

    const saveEdit = async () => {
        if (editTitle === todo.title) {
            setIsEditing(false);
            return;
        }
        setLoading(true);
        try {
            await axios.patch(`/api/todos/${todo.id}`, { title: editTitle });
            onChange();
            setIsEditing(false);
        } catch (error) {
            console.error("Failed to edit todo", error);
        } finally {
            setLoading(false);
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            saveEdit();
        } else if (e.key === 'Escape') {
            setIsEditing(false);
            setEditTitle(todo.title);
        }
    }

    return (
        <div className={`group flex items-center justify-between p-4 bg-white rounded-lg border border-gray-100 shadow-sm transition-all hover:shadow-md ${todo.is_complete ? 'bg-gray-50' : ''}`}>
            <div className="flex items-center gap-3 flex-1 min-w-0">
                <button
                    onClick={toggleComplete}
                    disabled={loading}
                    className={`flex-shrink-0 text-gray-400 hover:text-indigo-600 transition-colors ${todo.is_complete ? 'text-green-500 hover:text-green-600' : ''}`}
                >
                    {todo.is_complete ? (
                        <CheckCircle2 className="h-6 w-6" />
                    ) : (
                        <Circle className="h-6 w-6" />
                    )}
                </button>

                {isEditing ? (
                    <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onBlur={saveEdit}
                        onKeyDown={handleKeyDown}
                        autoFocus
                        className="flex-1 block w-full rounded-md border-0 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    />
                ) : (
                    <span
                        onClick={() => setIsEditing(true)}
                        className={`truncate text-sm font-medium cursor-pointer select-none ${todo.is_complete ? 'text-gray-400 line-through' : 'text-gray-700'}`}
                    >
                        {todo.title}
                    </span>
                )}

            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={deleteTodo}
                    disabled={loading}
                    type="button"
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
                >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                </button>
            </div>
        </div>
    );
}
