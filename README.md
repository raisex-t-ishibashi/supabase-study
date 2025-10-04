# supabase学習用のリポジトリ

# 事前準備

- 公式のセルフホスティングのページを参照し、dockerでSupabaseを立ち上げる。
  - https://supabase.com/docs/guides/self-hosting/docker#installing-and-running-supabase

```
# Get the code using git sparse checkout
git clone --filter=blob:none --no-checkout https://github.com/supabase/supabase
cd supabase

# latest tag 1.25.04 on 2025/8/11
git sparse-checkout set --cone docker && git checkout 1.25.04 
cd ..

# Make your new supabase project directory
mkdir supabase-example

# Tree should look like this
# .
# ├── supabase
# └── supabase-example

# Copy the compose files over to your project
cp -rf supabase/docker/* supabase-example

# Copy the fake env vars
cp supabase/docker/.env.example supabase-example/.env

# Switch to your project directory
cd supabase-example

# Pull docker images
docker compose pull
# Start the services (in detached mode)
docker compose up -d
```

## dbのportを公開する

```
  db:
    container_name: supabase-db
    ・・・
    # portsの設定を追加する
    ports:
      - 54321:${POSTGRES_PORT}
```


- http://localhost:8000 でダッシュボードにログインできること。
- `supabase init` 

# 初期化

このリポジトリルートで実施する。

```
$ npx supabase init
Need to install the following packages:
supabase@2.48.3
Ok to proceed? (y) y

Generate VS Code settings for Deno? [y/N] y
Generated VS Code settings in .vscode/settings.json. Please install the recommended extension!
Finished supabase init.
```


# DBマイグレーション
- Supabaseの変更をマイグレーションファイル化
- マイグレーションファイル作成しSupabaseに変更を適用


# トラブルシュート
- Supabaseの起動に失敗した時にDBを作り直したい。
  1. `docker compose down -v` してsupabaseを停止する。
  2. `supabase-example/volumes/db/data` を削除する。
  3. `docker compose up -d` でsupabaseを起動する。 

- storageにファイルアップロードできない
  - `StorageApiError: The file system does not support extended attributes or has the feature disabled.` のエラーの場合
    - docker-compose.ymlを修正する
      ```
        storage:
          volumes:
            # - ./volumes/storage:/var/lib/storage:z
            - storage_data:/var/lib/storage:z # storage_dataに変更

      volumes:
        storage_data: {} # 追加
      ```
