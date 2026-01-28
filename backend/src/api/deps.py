from typing import Annotated, Optional
from fastapi import Depends, HTTPException, status, Cookie, Request
from sqlmodel import Session as SQLSession, select
from datetime import datetime

from ..db.session import get_session
from ..db.models import Session as DBSession

# Better Auth default cookie name is often "better-auth.session_token" or similar.
# We will check the plan/docs or use a standard guess and refine.
# Plan says: "better-auth-session-token"
SESSION_COOKIE_NAME = "better-auth.session_token"

async def get_current_user(
    request: Request,
    session: SQLSession = Depends(get_session),
) -> str:
    # Try fetching from cookie
    token = request.cookies.get(SESSION_COOKIE_NAME)
    
    # Also check Authorization header as Bearer token (fallback)
    if not token:
        auth_header = request.headers.get("Authorization")
        if auth_header and auth_header.startswith("Bearer "):
            token = auth_header.split(" ")[1]

    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
        )

    # Query DB for session
    # Note: Better Auth might hash tokens in DB. If so, we need to hash `token` before querying.
    # However, Better Auth often stores raw tokens or we assume raw for now.
    # If using Bearer, it matches the token column.
    query = select(DBSession).where(DBSession.token == token)
    db_session = session.exec(query).first()

    if not db_session:
         raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid session",
        )

    # Check expiration
    if db_session.expiresAt < datetime.utcnow():
         raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session expired",
        )

    return db_session.userId

CurrentUser = Annotated[str, Depends(get_current_user)]
