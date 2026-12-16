const { PutObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const { getUserContext, send } = require('../_lib/auth');
const { getR2 } = require('../_lib/r2');
const { randomUUID } = require('node:crypto');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed.' });
  const context = await getUserContext(req);
  if (context.error) return send(res, context.error.status, { error: context.error.message });
  const { fileName, contentType, sizeBytes } = req.body || {};
  if (typeof fileName !== 'string' || !fileName.trim() || fileName.length > 255) return send(res, 400, { error: 'A valid file name is required.' });
  if (!Number.isSafeInteger(sizeBytes) || sizeBytes < 1 || sizeBytes > 100 * 1024 * 1024) return send(res, 413, { error: 'Files must be between 1 byte and 100 MB.' });
  const safeName = fileName.trim().replace(/[\\/\\0-\\x1f]/g, '_').replace(/\\.\\./g, '_');
  try {
    const { client, bucket } = getR2();
    const key = `${context.user.id}/${randomUUID()}/${safeName}`;
    const type = typeof contentType === 'string' && contentType.length <= 160 ? contentType : 'application/octet-stream';
    const command = new PutObjectCommand({ Bucket: bucket, Key: key, ContentType: type });
    const uploadUrl = await getSignedUrl(client, command, { expiresIn: 600 });
    return send(res, 200, { uploadUrl, objectKey: key, contentType: type, expiresIn: 600 });
  } catch (error) {
    return send(res, error.statusCode || 500, { error: error.statusCode ? error.message : 'Could not prepare the upload. Check the R2 configuration.' });
  }
};