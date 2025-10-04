import os
from supabase import create_client, Client

url: str = os.environ.get("SUPABASE_URL")
key: str = os.environ.get("SUPABASE_KEY") # anon key or service role key
supabase: Client = create_client(url, key)


# create bucket
response = supabase.storage.create_bucket("test-bucket", options={"public": False})
print("created bucket: ", response)

# list buckets
response = supabase.storage.list_buckets()
print("listed buckets: ", response) 

# get bucket
response = supabase.storage.get_bucket("test-bucket")
print("got bucket: ", response)

# upload file
with open("./empty_file", "rb") as f:
    response = (
        supabase.storage
        .from_("test-bucket")
        .upload(
            file=f,
            path="uploads/empty_file",
            file_options={"cache-control": "3600", "upsert": "false"}
        )
    )
print("uploaded file: ", response)

# create signed url
response = supabase.storage.from_("test-bucket").create_signed_url(
    path="uploads/empty_file",
    expires_in=60
)
print("created signed url: ", response)

# empty bucket
response = supabase.storage.empty_bucket("test-bucket")
print("emptied bucket: ", response)

# delete bucket
response = supabase.storage.delete_bucket("test-bucket")
print("deleted bucket: ", response)
