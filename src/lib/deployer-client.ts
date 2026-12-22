/**
 * HTTP client for the artifact deployer service.
 * Lets a claude.ai session push a large HTML page as raw-text parts, or binary
 * files via a presigned URL (sandbox uploads) or checksummed base64 parts, so
 * the model never encodes file bytes itself.
 */

const TIMEOUT_MS = 120_000;
// Commit pushes to GitHub, creates the Coolify app and queues the deploy in one request.
const COMMIT_TIMEOUT_MS = 600_000;

/** App manifest as the deployer accepts it. There is deliberately no field for secret values. */
export interface AppManifest {
  name: string;
  port?: number;
  health_path?: string;
  persist?: boolean;
  quota_mb?: number;
  env?: Record<string, string>;
  secret_names?: string[];
  access_mode?: 'only_me' | 'selected' | 'everyone';
  access_emails?: string[];
  /** Left out keeps the app's jobs; [] removes them. The deployer validates the rules. */
  schedules?: Array<{ name: string; cron: string; command: string; timeout_s?: number }>;
}

export class DeployerClient {
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
  }

  begin(body: { name: string; owner: string; mode: 'create' | 'update' }): Promise<unknown> {
    return this.request('POST', '/v1/uploads', body);
  }

  append(
    uploadId: string,
    body:
      | { path: string; index: number; total: number; text: string }
      | { path: string; index: number; total: number; b64: string; sha256: string },
  ): Promise<unknown> {
    return this.request('PUT', `/v1/uploads/${encodeURIComponent(uploadId)}/parts`, body);
  }

  uploadUrl(
    uploadId: string,
    body: { path: string; size: number; sha256: string },
  ): Promise<unknown> {
    return this.request('POST', `/v1/uploads/${encodeURIComponent(uploadId)}/remote`, body);
  }

  commit(uploadId: string): Promise<unknown> {
    return this.request(
      'POST',
      `/v1/uploads/${encodeURIComponent(uploadId)}/commit`,
      {},
      COMMIT_TIMEOUT_MS,
    );
  }

  status(deploymentUuid: string): Promise<unknown> {
    return this.request('GET', `/v1/deployments/${encodeURIComponent(deploymentUuid)}`);
  }

  capabilities(): Promise<unknown> {
    return this.request('GET', '/v1/capabilities');
  }

  beginAppUpload(manifest: AppManifest, size: number, sha256: string): Promise<unknown> {
    return this.request('POST', '/v1/apps/uploads', { manifest, size, sha256 });
  }

  commitAppUpload(uploadId: string): Promise<unknown> {
    return this.request(
      'POST',
      `/v1/apps/uploads/${encodeURIComponent(uploadId)}/commit`,
      {},
      COMMIT_TIMEOUT_MS,
    );
  }

  appStatus(name: string): Promise<unknown> {
    return this.request('GET', `/v1/apps/${encodeURIComponent(name)}`);
  }

  deployStatus(name: string, deployId: string): Promise<unknown> {
    return this.request(
      'GET',
      `/v1/apps/${encodeURIComponent(name)}/deploys/${encodeURIComponent(deployId)}`,
    );
  }

  private async request(
    method: string,
    path: string,
    body?: unknown,
    timeoutMs: number = TIMEOUT_MS,
  ): Promise<unknown> {
    let response: Response;
    try {
      response = await fetch(`${this.baseUrl}${path}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: AbortSignal.timeout(timeoutMs),
      });
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      throw new Error(`deployer unreachable at ${this.baseUrl}: ${reason}`, { cause: error });
    }

    const text = await response.text();
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = undefined;
    }

    if (!response.ok) {
      // Deployer errors are {"error": code, "message": message}; surface verbatim.
      const err = parsed as { error?: unknown; message?: unknown } | undefined;
      if (err && typeof err.error === 'string' && typeof err.message === 'string') {
        throw new Error(`${err.error}: ${err.message}`);
      }
      throw new Error(`HTTP ${response.status}: ${text.slice(0, 200)}`);
    }
    if (parsed === undefined) {
      throw new Error(`HTTP ${response.status}: ${text.slice(0, 200)}`);
    }
    return parsed;
  }
}
