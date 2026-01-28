"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { AddTodo } from "@/components/add-todo";
import { TodoItem } from "@/components/todo-item";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { LogOut, CheckSquare } from "lucide-react";

interface Todo {
    id: number;
    title: string;
    is_complete: boolean;
}

export default function TodosPage() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const fetchTodos = async () => {
        try {
            const { data } = await axios.get("/api/todos");
            setTodos(data);
        } catch (error) {
            console.error("Failed to fetch todos", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTodos();
    }, []);

    const handleSignOut = async () => {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/signin");
                },
            },
        });
    };

    return (
        <div className="min-h-screen bg-gray-50/50">
            <nav className="bg-white border-b border-gray-200">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center gap-2">
                            <div className="bg-indigo-600 p-1.5 rounded-lg">
                                <CheckSquare className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Evolution of Todo</h1>
                        </div>
                        <div className="flex items-center">
                            <button
                                onClick={handleSignOut}
                                className="inline-flex items-center gap-x-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
                            >
                                <LogOut className="h-4 w-4" />
                                Sign out
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="space-y-6">
                    <div className="text-center sm:text-left">
                        <h2 className="text-2xl font-bold text-gray-900">Variables & Tasks</h2>
                        <p className="mt-1 text-sm text-gray-500">Manage your daily tasks efficiently.</p>
                    </div>

                    <AddTodo onAdd={fetchTodos} />

                    <div className="space-y-3">
                        {loading ? (
                            <div className="p-8 text-center text-gray-500 animate-pulse">Loading tasks...</div>
                        ) : todos.length === 0 ? (
                            <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                                <div className="mx-auto h-12 w-12 text-gray-400">
                                    <CheckSquare className="h-full w-full" />
                                </div>
                                <h3 className="mt-2 text-sm font-semibold text-gray-900">No tasks yet</h3>
                                <p className="mt-1 text-sm text-gray-500">Get started by creating a new task above.</p>
                            </div>
                        ) : (
                            todos.map((todo) => (
                                <TodoItem key={todo.id} todo={todo} onChange={fetchTodos} />
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
