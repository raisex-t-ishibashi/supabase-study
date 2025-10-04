# 前提知識

いずれかしか指定できないオプション
- `--linked`: クラウドのプロジェクトとリンクしたい場合に使用する。
- `--local`: supabase startで作成したローカル開発スタックを指定する場合に使用する。
- `--db-url`: dockerでセルフホストしたsupabseを指定する場合に使用する。

この学習用リポジトリではセルフホストしているので `--db-url` を使用する。 

[YOUR-PASSWORD]
# posgresのdumpを取得する
```
npx supabase db dump --db-url postgresql://postgres:[YOUR-PASSWORD]@127.0.0.1:54321/postgres
npx supabase db dump --db-url postgresql://postgres:this_is_my_postgres_password@127.0.0.1:54321/postgres --data-only -f [file name]
npx supabase db dump --db-url postgresql://postgres:this_is_my_postgres_password@127.0.0.1:54321/postgres
```

# 差分を取得する
シャドーDBとリモートDBを比較してsupabase/migrationsに差分をマイグレーションファイルとして出力する。
```
npx supabase db diff --db-url postgresql://postgres:[YOUR-PASSWORD]@127.0.0.1:54321/postgres -f table_name
```

# DBリセット
DBを初期化し、マイグレーションを全て実行、その後seedデータの投入を実行。
```
npx supabase db reset --db-url postgresql://postgres:this_is_my_postgres_password@127.0.0.1:54321/postgres 
```

# マイグレーションの実行

```
npx supabase db push --db-url postgresql://postgres:this_is_my_postgres_password@127.0.0.1:54321/postgres 
npx supabase db push --db-url postgresql://postgres:this_is_my_postgres_password@127.0.0.1:54321/postgres --dry-run
```



# マイグレーションファイル作成
upabase/migrationsにマイグレーションファイルを作成する。
```
npx supabase migration new [migration name]
```

# マイグレーションのリスト

```
npx supabase migration list --db-url postgresql://postgres:this_is_my_postgres_password@127.0.0.1:54321/postgres
```


# トラブルシューティング

## tls errorが出る場合

https://github.com/supabase/cli/issues/4142

```
failed to connect to postgres: failed to connect to `host=127.0.0.1 user=postgres database=postgres`: tls error (server refused TLS connection)
```

環境変数でSSLを無効化する。
```
export PGSSLMODE=disable 
```