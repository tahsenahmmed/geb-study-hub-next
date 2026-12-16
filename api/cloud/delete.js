const { DeleteObjectCommand } = require('@aws-sdk/client-s3');
const { getUserContext, send } = require('../_lib/auth');
const { getR2 } = require('../_lib/r2');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed.' });
  const context = await getUserContext(req);
  if (context.error) return send(res, context.error.status, { error: context.error.message });
  const { fileId } = req.body || {};
  if (typeof fileId !== 'string') return send(res, 400, { error: 'A file ID is required.' });
  const { data: file, error } = await context.supabase.from('study_files').select('object_key').eq('id', fileId).single();
  if (error || !file) return send(res, 404, { error: 'File not found.' });
  try {
    const { client, bucket } = getR2();
    await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: file.object_key }));
    const { error: deleteError } = await context.supabase.from('study_files').delete().eq('id', fileId);
    if (deleteError) return send(res, 500, { error: 'The file was removed from storage, but its library record could not be deleted. Refresh and retry.' });
    return send(res, 200, { success: true });
  } catch (error) {
    return send(res, error.statusCode || 500, { error: error.statusCode ? error.message : 'Could not delete the file.' });
  }
};