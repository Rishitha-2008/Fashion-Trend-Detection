
import sqlite3

connection = sqlite3.connect("fashion.db")

tables = [
    "fashionpedia_results",
    "hm_sales"
]

for table in tables:
    count = connection.execute(
        f"SELECT COUNT(*) FROM {table}"
    ).fetchone()[0]

    print(table, ":", count, "records")

print("\nH&M dimensions:")

results = connection.execute(
    "SELECT dimension, COUNT(*) FROM hm_sales GROUP BY dimension"
).fetchall()

for row in results:
    print(row)

connection.close()
