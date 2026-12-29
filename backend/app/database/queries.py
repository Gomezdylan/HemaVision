import json

from backend.app.database.connection import get_connection

#Saves each Prediction
def save_run(user_id, image_hash, model_version, prediction, probabilities):
    with get_connection() as conn:
        cursor = conn.execute(
            """
            INSERT INTO runs (
                user_id,
                image_hash,
                model_version,
                prediction,
                probs
            )
            VALUES (?, ?, ?, ?, ?)
            """,
            (
                user_id,
                image_hash,
                model_version,
                prediction,
                json.dumps(probabilities)
            ),
        )

        return cursor.lastrowid

#Fetches Runs
def get_runs(user_id: int):
    with get_connection() as conn:
        rows = conn.execute(
            """
            SELECT * FROM runs
            WHERE user_id = ?
            ORDER BY timestamp DESC, id DESC
            """,
            (user_id,)
        ).fetchall()

        runs = [dict(row) for row in rows]

        for run in runs:
            run["probs"] = json.loads(run["probs"])

        return runs

#Updates Runs with pathologist review
def update_review(
    run_id: int,
    user_id: int,
    review: str,
    comments: str | None = None
):
    with get_connection() as conn:
        cursor = conn.execute(
            """
            UPDATE runs
            SET review = ?, comments = ?
            WHERE id = ? AND user_id = ?
            """,
            (review, comments, run_id, user_id)
        )

        return cursor.rowcount > 0