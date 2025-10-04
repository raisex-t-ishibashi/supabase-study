import { createClient } from '@supabase/supabase-js'
import fs from 'node:fs';
import path from 'node:path';

const supabaseUrl = process.env.SUPABASE_URL
const supabaseKey = process.env.SUPABASE_KEY // need service_role key

const supabase = createClient(supabaseUrl, supabaseKey)

// create bucket
async function createBucket() {
  const { data, error } = await supabase.storage.createBucket('test-bucket', {
    public: false,
  })
  console.log('createBucket: ', { data, error })
}

// list buckets
async function listBuckets() {
  const { data, error } = await supabase.storage.listBuckets()
  console.log('listBuckets: ', { data, error })
}

// get bucket
async function getBucket() {
  const { data, error } = await supabase.storage.getBucket('test-bucket')
  console.log('getBucket: ', { data, error })
}

// upload file
async function uploadFile() {
  const fileBuffer = fs.readFileSync(path.resolve('./empty_file'));
  const destKey = 'uploads/empty_file';
  const file = new File([], "./empty_file")
  const { data, error } = await supabase.storage
    .from('test-bucket')
    .upload(destKey, fileBuffer)
  console.log('uploadFile: ', { data, error })
}

// signed url
async function createSignedUrl() {
  const { data, error } = await supabase.storage
    .from('test-bucket')
    .createSignedUrl('uploads/empty_file', 60)
  console.log('createSignedUrl: ', { data, error })
}

// empty bucket
async function emptyBucket() {
  const { data, error } = await supabase.storage.emptyBucket('test-bucket')
  console.log('emptyBucket: ', { data, error })
}

// delete bucket
async function deleteBucket() {
  const { data, error } = await supabase.storage.deleteBucket('test-bucket')
  console.log('deleteBucket: ', { data, error })
}



await createBucket()
await listBuckets()
await getBucket()
await uploadFile()
await createSignedUrl()
await emptyBucket()
await deleteBucket()
