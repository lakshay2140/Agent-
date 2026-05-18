import { fileProxyAPIHandler } from '@/server/api-runtime/fileProxy';
import { createNextAPIRouteHandler } from '@/server/api-runtime/next';

type Params = Promise<{ id: string }>;

/**
 * File proxy service
 * GET /f/:id
 *
 * Features:
 * - Query database to get file record (without userId filter for public access)
 * - Generate access URL based on platform (desktop → local file, web → S3 presigned URL)
 * - Cache presigned URL in Redis to reduce S3 API calls
 * - Return 302 redirect
 */
export const GET = async (request: Request, segmentData: { params: Params }) => {
  const params = await segmentData.params;

  return createNextAPIRouteHandler(
    'file-proxy',
    (nextRequest) => fileProxyAPIHandler(nextRequest, params),
    { honoRuntime: 'root' },
  )(request);
};
