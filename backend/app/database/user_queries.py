import json
from backend.app.database.connection import get_connection


def create_user(email: str, password_hash: str, role: str):
    with get_connection() as conn:
        cursor = conn.execute("""
            INSERT INTO users (
                email,
                password_hash,
                role
            )
            VALUES (?, ?, ?)
        """, (email, password_hash, role))

        return cursor.lastrowid


def get_user_by_email(email: str):
    with get_connection() as conn:
        row = conn.execute("""
            SELECT * FROM users WHERE email = ?
            
        """,(email,)).fetchone()

        return dict(row) if row is not None else None


def get_user_by_id(id: int):
    with get_connection() as conn: 
        row = conn.execute("""
            SELECT * FROM users WHERE id = ?

        """,(id,)).fetchone()

    return dict(row) if row is not None else None