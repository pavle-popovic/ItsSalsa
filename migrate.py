"""
It's Salsa Movement - Supabase migration runner
Reads supabase/schema.sql and runs it against the Supabase PostgreSQL database.

Usage:
    python migrate.py --uri "postgresql://postgres.REF:PASSWORD@HOST:PORT/postgres"

Where to get the URI:
    Supabase Dashboard > Settings > Database > Connection string > URI tab
    Replace [YOUR-PASSWORD] in that string with your actual password.

You can also save it to .env as:
    Supabase_URI = postgresql://...
"""

import argparse
import sys
import re
import os
from urllib.parse import quote, urlparse, urlunparse
import psycopg2

SCHEMA_FILE = "supabase/schema.sql"
ENV_FILE = ".env"


def read_env(key):
    """Read a key from the .env file (format: Key = value)."""
    if not os.path.exists(ENV_FILE):
        return None
    with open(ENV_FILE, 'r', encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if line.lower().startswith(key.lower()):
                parts = line.split('=', 1)
                if len(parts) == 2:
                    return parts[1].strip()
    return None


def find_uri_in_env():
    """Scan .env for any line containing a postgresql:// URI."""
    for fname in [ENV_FILE, '.env.local']:
        if not os.path.exists(fname):
            continue
        with open(fname, 'r', encoding='utf-8') as f:
            for line in f:
                if 'postgresql://' in line or 'postgres://' in line:
                    # Extract just the URI part
                    for part in line.split():
                        if part.startswith('postgresql://') or part.startswith('postgres://'):
                            return part
                    # Try after '='
                    if '=' in line:
                        val = line.split('=', 1)[1].strip()
                        if val.startswith('postgresql://') or val.startswith('postgres://'):
                            return val
    return None


def inject_password_into_uri(uri, password):
    """Replace [YOUR-PASSWORD] placeholder or inject password into URI."""
    if '[YOUR-PASSWORD]' in uri:
        return uri.replace('[YOUR-PASSWORD]', quote(password, safe=''))
    # If no placeholder, try to inject into the URI directly
    parsed = urlparse(uri)
    if not parsed.password:
        netloc = f"{parsed.username}:{quote(password, safe='')}@{parsed.hostname}"
        if parsed.port:
            netloc += f":{parsed.port}"
        parsed = parsed._replace(netloc=netloc)
    return urlunparse(parsed)


def parse_sql_statements(sql_text):
    """Split SQL into individual statements, respecting $$ dollar-quoting."""
    sql_text = re.sub(r'--[^\n]*', '', sql_text)
    statements = []
    current = []
    in_dollar_quote = False

    for line in sql_text.split('\n'):
        stripped = line.strip()
        if not stripped:
            continue

        if '$$' in line:
            if line.count('$$') % 2 != 0:
                in_dollar_quote = not in_dollar_quote

        current.append(line)

        if not in_dollar_quote and stripped.endswith(';'):
            stmt = '\n'.join(current).strip()
            if stmt and stmt != ';':
                statements.append(stmt)
            current = []

    if current:
        stmt = '\n'.join(current).strip()
        if stmt:
            statements.append(stmt)

    return statements


def run_migration(conn_uri):
    print("\nConnecting to Supabase PostgreSQL...")

    # Add SSL if not already in URI
    if 'sslmode' not in conn_uri:
        sep = '&' if '?' in conn_uri else '?'
        conn_uri = conn_uri + sep + 'sslmode=require&connect_timeout=15'

    try:
        conn = psycopg2.connect(conn_uri)
        conn.autocommit = True
        cursor = conn.cursor()
        # Print which host we connected to
        parsed = urlparse(conn_uri)
        print(f"Connected to {parsed.hostname}:{parsed.port or 5432}\n")
    except psycopg2.OperationalError as e:
        print(f"Connection failed: {str(e).strip().splitlines()[0]}")
        print("\nGet the correct URI from: Supabase Dashboard > Settings > Database > Connection string")
        sys.exit(1)

    try:
        with open(SCHEMA_FILE, 'r', encoding='utf-8') as f:
            schema_sql = f.read()
    except FileNotFoundError:
        print(f"Schema file not found: {SCHEMA_FILE}")
        sys.exit(1)

    statements = parse_sql_statements(schema_sql)
    print(f"Running {len(statements)} SQL statements...\n")

    success = skipped = failed = 0

    for i, stmt in enumerate(statements, 1):
        preview = stmt.split('\n')[0].strip()[:75]
        print(f"  [{i:02d}/{len(statements)}] {preview}")
        try:
            cursor.execute(stmt)
            print(f"           OK")
            success += 1
        except psycopg2.Error as e:
            msg = str(e).strip().split('\n')[0]
            if 'already exists' in msg.lower() or 'duplicate' in msg.lower():
                print(f"           SKIPPED (already exists)")
                skipped += 1
            else:
                print(f"           FAILED: {msg}")
                failed += 1

    cursor.close()
    conn.close()

    print(f"\n{'='*52}")
    print(f"  Succeeded : {success}")
    print(f"  Skipped   : {skipped}  (already existed, safe to ignore)")
    print(f"  Failed    : {failed}")
    print(f"{'='*52}")

    if failed == 0:
        print("\nDatabase is ready. Run: npm run dev")
    else:
        print(f"\n{failed} statement(s) failed - check errors above.")


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description="Run Supabase schema migration")
    parser.add_argument('--uri', '-u', help='Full PostgreSQL connection URI')
    args = parser.parse_args()

    uri = args.uri or read_env('Supabase_URI') or find_uri_in_env()

    if not uri:
        print("No connection URI found. Paste your URI from:")
        print("  Supabase Dashboard > Settings > Database > Connection string > URI tab")
        print()
        try:
            uri = input("Paste URI here: ").strip()
        except (EOFError, KeyboardInterrupt):
            sys.exit(1)
        if not uri:
            sys.exit(1)

    password = read_env('Supabase_Password')
    if password and '[YOUR-PASSWORD]' in uri:
        uri = inject_password_into_uri(uri, password)

    run_migration(uri)
