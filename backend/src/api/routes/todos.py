from typing import List
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlmodel import Session, select
from datetime import datetime

from ...db.session import get_session
from ...db.models import Todo, TodoCreate, TodoUpdate
from ..deps import CurrentUser

router = APIRouter()

@router.get("/", response_model=List[Todo])
def read_todos(
    user_id: CurrentUser,
    session: Session = Depends(get_session),
    offset: int = 0,
    limit: int = Query(default=100, le=100),
):
    todos = session.exec(
        select(Todo)
        .where(Todo.user_id == user_id)
        .offset(offset)
        .limit(limit)
    ).all()
    return todos

@router.post("/", response_model=Todo, status_code=status.HTTP_201_CREATED)
def create_todo(
    todo_create: TodoCreate,
    user_id: CurrentUser,
    session: Session = Depends(get_session),
):
    todo = Todo.model_validate(todo_create, update={"user_id": user_id})
    session.add(todo)
    session.commit()
    session.refresh(todo)
    return todo

@router.patch("/{todo_id}", response_model=Todo)
def update_todo(
    todo_id: int,
    todo_update: TodoUpdate,
    user_id: CurrentUser,
    session: Session = Depends(get_session),
):
    todo = session.get(Todo, todo_id)
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    if todo.user_id != user_id:
        raise HTTPException(status_code=403, detail="Not authorized to update this todo")

    todo_data = todo_update.model_dump(exclude_unset=True)
    if todo_data:
        for key, value in todo_data.items():
            setattr(todo, key, value)
        todo.updated_at = datetime.utcnow()
        session.add(todo)
        session.commit()
        session.refresh(todo)
    return todo

@router.delete("/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_todo(
    todo_id: int,
    user_id: CurrentUser,
    session: Session = Depends(get_session),
):
    todo = session.get(Todo, todo_id)
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    if todo.user_id != user_id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this todo")

    session.delete(todo)
    session.commit()
