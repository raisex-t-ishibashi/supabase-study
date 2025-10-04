import os
from supabase import create_client, Client

url: str = os.environ.get("SUPABASE_URL")
key: str = os.environ.get("SUPABASE_KEY") # anon key or service role key
supabase: Client = create_client(url, key)

# fetch data
response = (
    supabase.table("notes")
    .select("*")
    .order("id", desc=True)
    .execute()
)
print("fetched: ", response.data)

# retrieve one row of data
response = (
    supabase.table("notes")
    .select("*")
    .order("id", desc=True)
    .limit(1)
    .single()
    .execute()
)
print("retrieved one: ", response.data)

# retrieve as csv
response = (
    supabase.table("notes")
    .select("*")
    .order("id", desc=True)
    .csv()
    .execute()
)
print("retrieved as csv: ", response.data)

# select data
response = (
    supabase.table("notes")
    .select("id, title")
    .eq("id", 2)
    .execute()
)
print("selected: ", response.data)

# delete data
response = (
    supabase.table("notes")
    .delete()
    .eq("id", 3)
    .execute()
)
print("deleted: ", response.data)

# insert data
response = (
    supabase.table("notes")
    .insert({"id": 3, "created_at": "2025-10-03T09:37:00+00:00", "title": "test_title3", "body": "test_body3"})
    .execute()
)
print("inserted: ", response.data)

# update data
response = (
    supabase.table("notes")
    .update({"title": "test_test_test"})
    .eq("id", 3)
    .execute()
)
print("updated: ", response.data)

# upsert data
response = (
    supabase.table("notes")
    .upsert({"id": 3, "title": "test_test_test_test", "body": "test_test_test_test"})
    .execute()
)
print("upserted: ", response.data)
