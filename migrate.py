"""
It's Salsa Movement — Supabase migration runner
Reads supabase/schema.sql and runs it against the Supabase PostgreSQL database.

Usage:
    python migrate.py --password YOUR_DB_PASSWORD

Where to find the password:
    Supabase Dashboard → Settings → Database → Database password
"""

import argparse
import sys
import re
import psycopg2
from psycopg2 import sql

SUPABASE_PROJECT_REF = "lbiuyyblegqcycgzcqru"
SUPABASE_DB_HOST = f"db.{SUPABASE_PROJECT_REF}.supabase.co"
SUPABASE_DB_PORT = 5432
SUPABASE_DB_NAME = "postgres"
SUPABASE_DB_USER = "postgres"
SCHEMA_FILE = "supabase/schema.sql"


def parse_sql_statements(sql_text):
    """Split SQL text into individual executable statements."""
    # Remove comments
    sql_text = re.sub(r'--[^\n]*', '', sql_text)
    # Split on semicolons but keep function bodies intact (between $$ markers)
    statements = []
    current = []
    in_dollar_quote = False

    for line in sql_text.split('\n'):
        stripped = line.strip()
        if not stripped:
            continue

        # Track $$ dollar quoting (used in PL/pgSQL functions)
        if '$$' in line:
            count = line.count('$$')
            if count % 2 != 0:
                in_dollar_quote = not in_dollar_quote

        current.append(line)

        if not in_dollar_quote and stripped.endswith(';'):
            stmt = '\n'.join(current).strip()
            if stmt and stmt != ';':
                statements.append(stmt)
            current = []

    # Catch any trailing statement without semicolon
    if current:
        stmt = '\n'.join(current).strip()
        if stmt:
            statements.append(stmt)

    return statements


def run_migration(password):
    print(f"\nConnecting to Supabase PostgreSQL...")
    print(f"  Host:     {SUPABASE_DB_HOST}")
    print(f"  Database: {SUPABASE_DB_NAME}")
    print(f"  User:     {SUPABASE_DB_USER}")
    print()

    try:
        conn = psycopg2.connect(
            host=SUPABASE_DB_HOST,
            port=SUPABASE_DB_PORT,
            dbname=SUPABASE_DB_NAME,
            user=SUPABASE_DB_USER,
            password=password,
            connect_timeout=15,
            sslmode='require',
        )
        conn.autocommit = True
        cursor = conn.cursor()
        print("Connected successfully.\n")
    except psycopg2.OperationalError as e:
        print(f"Connection failed: {e}")
        print("\nMake sure your password is correct.")
        print("Find it at: Supabase Dashboard → Settings → Database → Database password")
        sys.exit(1)

    # Read schema file
    try:
        with open(SCHEMA_FILE, 'r', encoding='utf-8') as f:
            schema_sql = f.read()
    except FileNotFoundError:
        print(f"Schema file not found: {SCHEMA_FILE}")
        sys.exit(1)

    statements = parse_sql_statements(schema_sql)
    print(f"Running {len(statements)} SQL statements from {SCHEMA_FILE}...\n")

    success = 0
    skipped = 0
    failed = 0

    for i, stmt in enumerate(statements, 1):
        # Get a short preview of the statement for logging
        first_line = stmt.split('\n')[0].strip()[:80]
        print(f"  [{i}/{len(statements)}] {first_line}")

        try:
            cursor.execute(stmt)
            print(f"           OK")
            success += 1
        except psycopg2.Error as e:
            error_msg = str(e).strip().split('\n')[0]
            # Treat "already exists" errors as skipped (idempotent re-runs)
            if 'already exists' in error_msg.lower() or 'duplicate' in error_msg.lower():
                print(f"           SKIPPED (already exists)")
                skipped += 1
            else:
                print(f"           ERROR: {error_msg}")
                failed += 1

    cursor.close()
    conn.close()

    print(f"\n{'='*50}")
    print(f"Migration complete:")
    print(f"  Succeeded : {success}")
    print(f"  Skipped   : {skipped} (already existed)")
    print(f"  Failed    : {failed}")
    print(f"{'='*50}")

    if failed == 0:
        print("\nDatabase is ready. Start the dev server with: npm run dev")
    else:
        print(f"\n{failed} statement(s) failed. Check the errors above.")


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description="Run Supabase schema migration")
    parser.add_argument(
        '--password', '-p',
        required=True,
        help='Supabase database password (Supabase Dashboard → Settings → Database)',
    )
    args = parser.parse_args()
    run_migration(args.password)
