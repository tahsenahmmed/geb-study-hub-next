const { GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const { getUserContext, send } = require('../_lib/auth');
const { getR2 } = require('../_lib/r2');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed.' });
  const context = await getUserContext(req);
  if (context.error) return send(res, context.error.status, { error: context.error.message });
  const { fileId, preview } = req.body || {};
  if (typeof fileId !== 'string') return send(res, 400, { error: 'A file ID is required.' });
  const { data: file, error } = await context.supabase.from('study_files').select('object_key,file_name,content_type').eq('id', fileId).single();
  if (error || !file) return send(res, 404, { error: 'File not found.' });
  try {
    const { client, bucket } = getR2();
    const command = new GetObjectCommand({ Bucket: bucket, Key: file.object_key, ResponseContentDisposition: `${preview ? 'inline' : 'attachment'}; filename="${file.file_name.replace(/["\\\\\\r\\n]/g, '_')}"` });
    const url = await getSignedUrl(client, command, { expiresIn: 300 });
    return send(res, 200, { url, expiresIn: 300 });
  } catch (error) {
    return send(res, error.statusCode || 500, { error: error.statusCode ? error.message : 'Could not prepare the download.' });
  }
};