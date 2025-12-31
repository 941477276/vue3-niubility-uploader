const r=`const express = require('express');\r
const multer = require('multer');\r
const path = require('path');\r
const fs = require('fs');\r
const cors = require('cors');\r
const { formidable } = require('formidable');\r
\r
// Create Express app\r
const app = express();\r
const PORT = process.env.PORT || 3001;\r
\r
// Enable CORS\r
app.use(cors());\r
\r
// Middleware to parse JSON\r
app.use(express.json({ limit: '50mb' }));\r
app.use(express.urlencoded({ extended: true, limit: '50mb' }));\r
\r
// Create upload directory if it doesn't exist\r
const uploadDir = path.join(__dirname, 'temp');\r
if (!fs.existsSync(uploadDir)) {\r
  fs.mkdirSync(uploadDir, { recursive: true });\r
}\r
\r
// Temporary directory for chunked uploads\r
const tempDir = path.join(__dirname, 'chunk-temp');\r
if (!fs.existsSync(tempDir)) {\r
  fs.mkdirSync(tempDir, { recursive: true });\r
}\r
\r
// Configure multer for regular file uploads\r
const storage = multer.diskStorage({\r
  destination: (req, file, cb) => {\r
    cb(null, uploadDir);\r
  },\r
  filename: (req, file, cb) => {\r
    // Use original filename with timestamp to avoid conflicts\r
    const mimeType = file.mimetype;\r
    const fileName = 'img.' + mimeType.split('/').pop().toLowerCase();\r
    console.log('multer.diskStorage, filename', fileName, file);\r
    const ext = path.extname(file.originalname || fileName);\r
    const name = path.basename(file.originalname || fileName, ext);\r
    const filename = \`\${name}_\${Date.now()}\${ext}\`;\r
    cb(null, filename);\r
  }\r
});\r
\r
const upload = multer({\r
  storage: storage,\r
  limits: {\r
    fileSize: 10 * 1024 * 1024 * 1024 // 10GB max file size\r
  }\r
});\r
\r
// In-memory storage for upload sessions (in production, use Redis or database)\r
const uploadSessions = new Map();\r
\r
\r
/**\r
 * GET /health - Health check endpoint\r
 */\r
app.get('/health', (req, res) => {\r
  res.json({ status: 'OK', timestamp: new Date().toISOString() });\r
});\r
\r
/**\r
 * POST /upload - Single file upload endpoint\r
 */\r
app.post('/upload', upload.single('file'), (req, res) => {\r
  try {\r
    if (!req.file) {\r
      return res.status(400).json({ error: 'No file uploaded' });\r
    }\r
\r
    let name = req.name;\r
    // Return success response with file info\r
    res.json({\r
      success: true,\r
      message: 'File uploaded successfully',\r
      file: {\r
        filename: req.file.filename || name,\r
        originalName: req.file.originalname || name,\r
        size: req.file.size,\r
        path: req.file.path\r
      }\r
    });\r
  } catch (error) {\r
    console.error('Upload error:', error);\r
    res.status(500).json({ error: 'Failed to upload file' });\r
  }\r
});\r
\r
/**\r
 * POST /upload/init - Initialize a chunked upload session\r
 */\r
app.post('/upload/init', async (req, res) => {\r
  try {\r
    const { fileName, fileSize, fileType, uploadId } = req.body;\r
    console.log('/upload/init', req.body);\r
\r
    if (!fileName || !fileSize) {\r
      return res.status(400).json({ error: 'Missing required fields: fileName, fileSize' });\r
    }\r
\r
    // Create session data\r
    const session = {\r
      uploadId,\r
      fileName,\r
      fileSize: parseInt(fileSize),\r
      fileType: fileType || '',\r
      uploadedSize: 0,\r
      totalChunks: 0,\r
      uploadedChunks: new Set(),\r
      createdAt: new Date().toISOString(),\r
      expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(), // 1 hours\r
      tempFilePath: path.join(tempDir, uploadId)\r
    };\r
\r
    const tempFilePath = path.resolve(__dirname, \`./chunk-temp/\${uploadId}\`)\r
    console.log('/upload/init, tempFilePath', fs.existsSync(session.tempFilePath), session.tempFilePath, tempFilePath);\r
    // Create temporary directory for this upload\r
    if (!fs.existsSync(tempFilePath)) {\r
      try {\r
        fs.mkdirSync(tempFilePath, { recursive: true });\r
      } catch (err) {\r
        console.error('创建文件夹失败', err);\r
      }\r
\r
    }\r
\r
    // Store session\r
    uploadSessions.set(uploadId, session);\r
\r
    // Clean up expired sessions periodically\r
    if (uploadSessions.size > 100) { // Clean up if we have too many sessions\r
      console.log('/upload/init 清空session')\r
      const now = Date.now();\r
      for (const [id, session] of uploadSessions) {\r
        if (new Date(session.expiresAt).getTime() < now) {\r
          cleanupUploadSession(id);\r
        }\r
      }\r
    }\r
\r
    // Return session info\r
    res.json({\r
      success: true,\r
      uploadId,\r
      message: 'Upload session initialized successfully'\r
    });\r
\r
  } catch (error) {\r
    console.error('Init upload error:', error);\r
    res.status(500).json({ error: 'Failed to initialize upload session' });\r
  }\r
});\r
\r
/**\r
 * 跨分区移动文件\r
 * @param sourcePath 源文件地址\r
 * @param targetPath 目标文件地址\r
 * @returns {Promise<void>}\r
 */\r
async function moveFileAcrossPartitions(sourcePath, targetPath) {\r
  try {\r
    // 确保目标目录存在\r
    const targetDir = path.dirname(targetPath);\r
    fs.mkdirSync(targetDir, { recursive: true });\r
\r
    // 创建可读流和可写流\r
    const readStream = fs.createReadStream(sourcePath);\r
    const writeStream = fs.createWriteStream(targetPath);\r
\r
    // 管道传输数据\r
    await new Promise((resolve, reject) => {\r
      readStream.pipe(writeStream)\r
        .on('finish', resolve)\r
        .on('error', reject);\r
    });\r
\r
    // 删除源文件\r
    fs.unlinkSync(sourcePath);\r
\r
    console.log(\`文件移动成功（跨分区），源文件：\${sourcePath}，目标文件：\${targetPath}\`);\r
  } catch (err) {\r
    console.error('移动文件失败:', err);\r
  }\r
}\r
\r
app.post('/upload/chunk', async (req, res) => {\r
  try {\r
\r
    const form = formidable({\r
      multiples: false,\r
      // maxFileSize: 100 * 1024 * 1024 // 100MB\r
    });\r
\r
    form.parse(req, async (err, fields, files) => {\r
      if (err) {\r
        return res.status(500).json({\r
          success: false,\r
          message: '解析表单失败: ' + err.message\r
        });\r
      }\r
\r
      try {\r
        // console.log('fields', fields);\r
        const { uploadId, chunkIndex, filename, chunk, totalChunks } = fields;\r
        const chunkFiles = files.file || [];\r
\r
        const chunkIndexInt = parseInt(chunkIndex[0]);\r
        const totalChunksInt = parseInt(totalChunks[0]);\r
        // console.log('chunkFiles', chunkFiles);\r
        if (chunkFiles.length == 0) {\r
          return res.status(400).json({\r
            success: false,\r
            message: '未收到分片文件'\r
          });\r
        }\r
\r
\r
        if (!uploadId[0] || isNaN(chunkIndexInt) || isNaN(totalChunks)) {\r
          return res.status(400).json({ error: 'Missing required fields: uploadId, chunkIndex, totalChunks' });\r
        }\r
\r
        // Check if upload session exists\r
        const session = uploadSessions.get(uploadId[0]);\r
        if (!session) {\r
          return res.status(404).json({ error: 'Upload session not found' });\r
        }\r
\r
        // Check if chunk was already uploaded\r
        if (session.uploadedChunks.has(chunkIndexInt)) {\r
          return res.json({\r
            success: true,\r
            message: 'Chunk already uploaded',\r
            chunkIndex: chunkIndexInt,\r
            status: 'duplicate'\r
          });\r
        }\r
\r
        // 移动临时文件到目标位置\r
        const chunkPath = path.join(session.tempFilePath, \`chunk_\${chunkIndexInt}.tmp\`);\r
        // fs.renameSync(chunkFiles[0].filepath, chunkPath);\r
        await moveFileAcrossPartitions(chunkFiles[0].filepath, chunkPath);\r
\r
\r
        // Update session with chunk info\r
        session.uploadedChunks.add(chunkIndexInt);\r
        // session.uploadedSize += req.file.size;\r
        session.uploadedSize += chunkFiles[0].length || 0;\r
        session.totalChunks = totalChunksInt;\r
\r
        // Update expiration time\r
        session.expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();\r
\r
        // Return success response\r
        res.json({\r
          success: true,\r
          message: 'Chunk uploaded successfully',\r
          chunkIndex: chunkIndexInt,\r
          totalChunks: totalChunksInt,\r
          uploadedSize: session.uploadedSize,\r
          progress: Math.round((session.uploadedSize / session.fileSize) * 100)\r
        });\r
\r
      } catch (error) {\r
        console.error(error);\r
        res.status(500).json({\r
          success: false,\r
          message: '分片上传失败: ' + error.message\r
        });\r
      }\r
    });\r
\r
  } catch (error) {\r
    console.error('Chunk upload error:', error);\r
    res.status(500).json({ error: 'Failed to upload chunk' });\r
  }\r
});\r
\r
/**\r
 * POST /upload/finalize - Finalize a chunked upload\r
 */\r
app.post('/upload/finalize', async (req, res) => {\r
  try {\r
    const { uploadId, fileName, fileSize } = req.body;\r
\r
    if (!uploadId) {\r
      return res.status(400).json({ error: 'Missing required field: uploadId' });\r
    }\r
\r
    // Check if upload session exists\r
    const session = uploadSessions.get(uploadId);\r
    // console.log('/upload/finalize, session', uploadId, session, uploadSessions);\r
    if (!session) {\r
      return res.status(404).json({ error: 'Upload session not found' });\r
    }\r
\r
    // Verify all chunks were uploaded\r
    if (session.uploadedChunks.size !== session.totalChunks) {\r
      const missingChunks = [];\r
      for (let i = 0; i < session.totalChunks; i++) {\r
        if (!session.uploadedChunks.has(i)) {\r
          missingChunks.push(i);\r
        }\r
      }\r
\r
      return res.status(400).json({\r
        error: 'Not all chunks have been uploaded',\r
        missingChunks,\r
        uploadedChunks: Array.from(session.uploadedChunks),\r
        totalChunks: session.totalChunks\r
      });\r
    }\r
\r
    // Verify file size matches\r
    if (fileSize && parseInt(fileSize) !== session.fileSize) {\r
      return res.status(400).json({\r
        error: 'File size mismatch',\r
        expected: session.fileSize,\r
        actual: fileSize\r
      });\r
    }\r
\r
    // Reassemble the file from chunks\r
    const finalFilePath = path.join(tempDir, session.fileName);\r
    const writeStream = fs.createWriteStream(finalFilePath);\r
\r
    // Sort chunks by index and pipe them in order\r
    const chunkFiles = fs.readdirSync(session.tempFilePath);\r
    const sortedChunks = chunkFiles\r
      .filter(f => f.startsWith('chunk_'))\r
      .sort((a, b) => {\r
        const indexA = parseInt(a.split('_')[1]);\r
        const indexB = parseInt(b.split('_')[1]);\r
        return indexA - indexB;\r
      });\r
\r
    let chunksProcessed = 0;\r
\r
    // console.log('/upload/finalize, sortedChunks', sortedChunks);\r
    // Process each chunk in sequence\r
    for (const chunkFile of sortedChunks) {\r
      const chunkPath = path.join(session.tempFilePath, chunkFile);\r
      const chunkData = fs.readFileSync(chunkPath);\r
\r
      if (!writeStream.write(chunkData)) {\r
        // If the stream wants us to wait, wait until it's ready\r
        await new Promise(resolve => writeStream.once('drain', resolve));\r
      }\r
\r
      chunksProcessed++;\r
    }\r
\r
    // Close the write stream\r
    writeStream.end();\r
\r
    // Wait for the stream to finish writing\r
    await new Promise((resolve, reject) => {\r
      writeStream.on('finish', resolve);\r
      writeStream.on('error', reject);\r
    });\r
\r
    // Verify the final file size\r
    const finalStats = fs.statSync(finalFilePath);\r
    if (finalStats.size !== session.fileSize) {\r
      // Clean up and return error\r
      fs.unlinkSync(finalFilePath);\r
      cleanupUploadSession(uploadId);\r
      return res.status(500).json({\r
        error: 'Final file size does not match expected size',\r
        expected: session.fileSize,\r
        actual: finalStats.size,\r
        finalFilePath\r
      });\r
    }\r
\r
    // Clean up temporary files\r
    cleanupUploadSession(uploadId);\r
\r
    // Return success response\r
    res.json({\r
      success: true,\r
      message: 'File uploaded successfully',\r
      file: {\r
        filename: session.fileName,\r
        size: finalStats.size,\r
        path: finalFilePath\r
      }\r
    });\r
\r
  } catch (error) {\r
    console.error('Finalize upload error:', error);\r
    res.status(500).json({ error: 'Failed to finalize upload' });\r
  }\r
});\r
\r
/**\r
 * Clean up upload session and temporary files\r
 * @param {string} uploadId - The upload session ID\r
 */\r
function cleanupUploadSession(uploadId) {\r
  const session = uploadSessions.get(uploadId);\r
  // console.log('cleanupUploadSession', uploadId, session);\r
  if (session) {\r
    // Remove temporary directory\r
    if (fs.existsSync(session.tempFilePath)) {\r
      console.log('cleanupUploadSession删除临时目录', session.tempFilePath);\r
      try {\r
        fs.rmSync(session.tempFilePath, { recursive: true });\r
      } catch (error) {\r
        console.error(\`Failed to remove temp directory for \${uploadId}:\`, error);\r
      }\r
    }\r
\r
    // Remove session from map\r
    uploadSessions.delete(uploadId);\r
  }\r
}\r
\r
// Periodic cleanup of expired sessions (every hour)\r
setInterval(() => {\r
  const now = Date.now();\r
  for (const [id, session] of uploadSessions) {\r
    if (new Date(session.expiresAt).getTime() < now) {\r
      console.log(\`Cleaning up expired upload session: \${id}\`);\r
      cleanupUploadSession(id);\r
    }\r
  }\r
}, 60 * 60 * 1000); // Every hour\r
\r
// Start server\r
app.listen(PORT, () => {\r
  console.log(\`服务器运行在端口 \${PORT}\`)\r
  console.log(\`文件上传服务器运行在端口 \${PORT}\`)\r
  console.log(\`服务地址: http://localhost:\${PORT}\`)\r
  console.log(\`Upload directory: \${uploadDir}\`);\r
  console.log(\`Temp directory: \${tempDir}\`);\r
  if (!fs.existsSync(tempDir)) {\r
    fs.mkdirSync(tempDir, { recursive: true });\r
  }\r
  if (!fs.existsSync(uploadDir)) {\r
    fs.mkdirSync(uploadDir, { recursive: true });\r
  }\r
});\r
\r
module.exports = app;\r
`;export{r as default};
