/**
 * MCP Server Tests v2.0.0
 *
 * Tests for the consolidated MCP tool layer.
 * CoolifyClient methods are fully tested in coolify-client.test.ts (174 tests).
 * These tests verify MCP server instantiation and structure.
 */
import { createRequire } from 'module';
import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import {
  CoolifyMcpServer,
  VERSION,
  truncateLogs,
  getApplicationActions,
  getDeploymentActions,
  getPagination,
} from '../lib/mcp-server.js';

// Scope gate (src/lib/scope.ts) needs 24-char lowercase uuids and an environment-14 app.
const APP_UUID = 'a'.repeat(24);
const DEPLOYMENT_UUID = 'd'.repeat(24);

describe('CoolifyMcpServer v2', () => {
  let server: CoolifyMcpServer;

  beforeEach(() => {
    server = new CoolifyMcpServer({
      baseUrl: 'http://localhost:3000',
      accessToken: 'test-token',
    });
    // These tests cover handler wiring, not scope: every app is reported as in scope.
    // Scope behaviour itself is covered in scope-gate.test.ts.
    jest
      .spyOn(server['client'], 'getApplication')
      .mockResolvedValue({ environment_id: 14 } as never);
  });

  describe('constructor', () => {
    it('should create server instance', () => {
      expect(server).toBeInstanceOf(CoolifyMcpServer);
    });

    it('should be an MCP server with connect method', () => {
      expect(typeof server.connect).toBe('function');
    });

    it('should report version matching package.json', () => {
      const _require = createRequire(import.meta.url);
      const { version } = _require('../../package.json');
      expect(VERSION).toBe(version);
    });
  });

  describe('client', () => {
    it('should have client instance', () => {
      const client = server['client'];
      expect(client).toBeDefined();
    });

    it('should have all required client methods', () => {
      const client = server['client'];

      // Core methods
      expect(typeof client.getVersion).toBe('function');

      // Server operations
      expect(typeof client.listServers).toBe('function');
      expect(typeof client.getServer).toBe('function');
      expect(typeof client.getServerResources).toBe('function');
      expect(typeof client.getServerDomains).toBe('function');
      expect(typeof client.validateServer).toBe('function');

      // Project operations
      expect(typeof client.listProjects).toBe('function');
      expect(typeof client.getProject).toBe('function');
      expect(typeof client.createProject).toBe('function');
      expect(typeof client.updateProject).toBe('function');
      expect(typeof client.deleteProject).toBe('function');

      // Environment operations
      expect(typeof client.listProjectEnvironments).toBe('function');
      expect(typeof client.getProjectEnvironment).toBe('function');
      expect(typeof client.getProjectEnvironmentWithDatabases).toBe('function');
      expect(typeof client.createProjectEnvironment).toBe('function');
      expect(typeof client.deleteProjectEnvironment).toBe('function');

      // Application operations
      expect(typeof client.listApplications).toBe('function');
      expect(typeof client.getApplication).toBe('function');
      expect(typeof client.createApplicationPublic).toBe('function');
      expect(typeof client.createApplicationPrivateGH).toBe('function');
      expect(typeof client.createApplicationPrivateKey).toBe('function');
      expect(typeof client.createApplicationDockerImage).toBe('function');
      expect(typeof client.createApplicationDockerfile).toBe('function');
      expect(typeof client.updateApplication).toBe('function');
      expect(typeof client.deleteApplication).toBe('function');
      expect(typeof client.getApplicationLogs).toBe('function');

      // Control operations
      expect(typeof client.startApplication).toBe('function');
      expect(typeof client.stopApplication).toBe('function');
      expect(typeof client.restartApplication).toBe('function');
      expect(typeof client.startDatabase).toBe('function');
      expect(typeof client.stopDatabase).toBe('function');
      expect(typeof client.restartDatabase).toBe('function');
      expect(typeof client.startService).toBe('function');
      expect(typeof client.stopService).toBe('function');
      expect(typeof client.restartService).toBe('function');

      // Database operations
      expect(typeof client.listDatabases).toBe('function');
      expect(typeof client.getDatabase).toBe('function');
      expect(typeof client.deleteDatabase).toBe('function');
      expect(typeof client.createPostgresql).toBe('function');
      expect(typeof client.createMysql).toBe('function');
      expect(typeof client.createMariadb).toBe('function');
      expect(typeof client.createMongodb).toBe('function');
      expect(typeof client.createRedis).toBe('function');
      expect(typeof client.createKeydb).toBe('function');
      expect(typeof client.createClickhouse).toBe('function');
      expect(typeof client.createDragonfly).toBe('function');

      // Service operations
      expect(typeof client.listServices).toBe('function');
      expect(typeof client.getService).toBe('function');
      expect(typeof client.createService).toBe('function');
      expect(typeof client.updateService).toBe('function');
      expect(typeof client.deleteService).toBe('function');

      // Environment variable operations
      expect(typeof client.listApplicationEnvVars).toBe('function');
      expect(typeof client.createApplicationEnvVar).toBe('function');
      expect(typeof client.updateApplicationEnvVar).toBe('function');
      expect(typeof client.deleteApplicationEnvVar).toBe('function');
      expect(typeof client.listServiceEnvVars).toBe('function');
      expect(typeof client.createServiceEnvVar).toBe('function');
      expect(typeof client.deleteServiceEnvVar).toBe('function');

      // Deployment operations
      expect(typeof client.listDeployments).toBe('function');
      expect(typeof client.getDeployment).toBe('function');
      expect(typeof client.deployByTagOrUuid).toBe('function');
      expect(typeof client.listApplicationDeployments).toBe('function');
      expect(typeof client.cancelDeployment).toBe('function');

      // Private key operations
      expect(typeof client.listPrivateKeys).toBe('function');
      expect(typeof client.getPrivateKey).toBe('function');
      expect(typeof client.createPrivateKey).toBe('function');
      expect(typeof client.updatePrivateKey).toBe('function');
      expect(typeof client.deletePrivateKey).toBe('function');

      // GitHub App operations
      expect(typeof client.listGitHubApps).toBe('function');
      expect(typeof client.createGitHubApp).toBe('function');
      expect(typeof client.updateGitHubApp).toBe('function');
      expect(typeof client.deleteGitHubApp).toBe('function');

      // Backup operations
      expect(typeof client.listDatabaseBackups).toBe('function');
      expect(typeof client.getDatabaseBackup).toBe('function');
      expect(typeof client.createDatabaseBackup).toBe('function');
      expect(typeof client.updateDatabaseBackup).toBe('function');
      expect(typeof client.deleteDatabaseBackup).toBe('function');
      expect(typeof client.listBackupExecutions).toBe('function');
      expect(typeof client.getBackupExecution).toBe('function');

      // Diagnostic operations
      expect(typeof client.diagnoseApplication).toBe('function');
      expect(typeof client.diagnoseServer).toBe('function');
      expect(typeof client.findInfrastructureIssues).toBe('function');

      // Batch operations
      expect(typeof client.restartProjectApps).toBe('function');
      expect(typeof client.bulkEnvUpdate).toBe('function');
      expect(typeof client.stopAllApps).toBe('function');
      expect(typeof client.redeployProjectApps).toBe('function');

      // Team operations
      expect(typeof client.listTeams).toBe('function');
      expect(typeof client.getTeam).toBe('function');
      expect(typeof client.getTeamMembers).toBe('function');
      expect(typeof client.getCurrentTeam).toBe('function');
      expect(typeof client.getCurrentTeamMembers).toBe('function');

      // Cloud token operations
      expect(typeof client.listCloudTokens).toBe('function');
      expect(typeof client.getCloudToken).toBe('function');
      expect(typeof client.createCloudToken).toBe('function');
      expect(typeof client.updateCloudToken).toBe('function');
      expect(typeof client.deleteCloudToken).toBe('function');
      expect(typeof client.validateCloudToken).toBe('function');

      // Application storage operations
      expect(typeof client.listApplicationStorages).toBe('function');
      expect(typeof client.createApplicationStorage).toBe('function');
      expect(typeof client.updateApplicationStorage).toBe('function');
      expect(typeof client.deleteApplicationStorage).toBe('function');

      // Application scheduled task operations
      expect(typeof client.listApplicationScheduledTasks).toBe('function');
      expect(typeof client.createApplicationScheduledTask).toBe('function');
      expect(typeof client.updateApplicationScheduledTask).toBe('function');
      expect(typeof client.deleteApplicationScheduledTask).toBe('function');
      expect(typeof client.listApplicationScheduledTaskExecutions).toBe('function');

      // Application preview operations
      expect(typeof client.deleteApplicationPreview).toBe('function');

      // Database environment variable operations
      expect(typeof client.listDatabaseEnvVars).toBe('function');
      expect(typeof client.createDatabaseEnvVar).toBe('function');
      expect(typeof client.updateDatabaseEnvVar).toBe('function');
      expect(typeof client.bulkUpdateDatabaseEnvVars).toBe('function');
      expect(typeof client.deleteDatabaseEnvVar).toBe('function');

      // Database storage operations
      expect(typeof client.listDatabaseStorages).toBe('function');
      expect(typeof client.createDatabaseStorage).toBe('function');
      expect(typeof client.updateDatabaseStorage).toBe('function');
      expect(typeof client.deleteDatabaseStorage).toBe('function');

      // Delete backup execution
      expect(typeof client.deleteBackupExecution).toBe('function');

      // Service env var bulk operations
      expect(typeof client.bulkUpdateServiceEnvVars).toBe('function');

      // Service storage operations
      expect(typeof client.listServiceStorages).toBe('function');
      expect(typeof client.createServiceStorage).toBe('function');
      expect(typeof client.updateServiceStorage).toBe('function');
      expect(typeof client.deleteServiceStorage).toBe('function');

      // Service scheduled task operations
      expect(typeof client.listServiceScheduledTasks).toBe('function');
      expect(typeof client.createServiceScheduledTask).toBe('function');
      expect(typeof client.updateServiceScheduledTask).toBe('function');
      expect(typeof client.deleteServiceScheduledTask).toBe('function');
      expect(typeof client.listServiceScheduledTaskExecutions).toBe('function');

      // Hetzner cloud operations
      expect(typeof client.listHetznerLocations).toBe('function');
      expect(typeof client.listHetznerServerTypes).toBe('function');
      expect(typeof client.listHetznerImages).toBe('function');
      expect(typeof client.listHetznerSSHKeys).toBe('function');
      expect(typeof client.createHetznerServer).toBe('function');

      // GitHub App repository operations
      expect(typeof client.listGitHubAppRepositories).toBe('function');
      expect(typeof client.listGitHubAppBranches).toBe('function');

      // Resources operations
      expect(typeof client.listResources).toBe('function');

      // Health operations
      expect(typeof client.getHealth).toBe('function');

      // API enable/disable operations
      expect(typeof client.enableApi).toBe('function');
      expect(typeof client.disableApi).toBe('function');

      // Version caching
      expect(typeof client.getCachedVersion).toBe('function');
    });
  });

  describe('server configuration', () => {
    it('should store baseUrl and accessToken in client', () => {
      const client = server['client'];
      // CoolifyClient stores base URL without /api/v1 suffix
      expect(client['baseUrl']).toBe('http://localhost:3000');
      expect(client['accessToken']).toBe('test-token');
    });
  });

  describe('env_vars tool handler', () => {
    // Reach the SDK-registered handler so the is_buildtime / is_runtime
    // passthrough lines are actually executed (not just type-checked).
    const callEnvVars = async (
      srv: CoolifyMcpServer,
      args: Record<string, unknown>,
    ): Promise<unknown> => {
      const tool = (
        srv as unknown as {
          _registeredTools: Record<
            string,
            { handler: (args: Record<string, unknown>, extra: unknown) => Promise<unknown> }
          >;
        }
      )._registeredTools['env_vars'];
      return tool.handler(args, {});
    };

    it('forwards is_buildtime/is_runtime to createApplicationEnvVar', async () => {
      const spy = jest
        .spyOn(server['client'], 'createApplicationEnvVar')
        .mockResolvedValue({ uuid: 'env-1' });

      await callEnvVars(server, {
        resource: 'application',
        action: 'create',
        uuid: APP_UUID,
        key: 'PEM_KEY',
        value: '-----BEGIN-----',
        is_buildtime: false,
        is_runtime: true,
      });

      expect(spy).toHaveBeenCalledWith(APP_UUID, {
        key: 'PEM_KEY',
        value: '-----BEGIN-----',
        is_buildtime: false,
        is_runtime: true,
        is_literal: true,
      });
    });

    it('forwards is_buildtime/is_runtime to updateApplicationEnvVar', async () => {
      const spy = jest
        .spyOn(server['client'], 'updateApplicationEnvVar')
        .mockResolvedValue({ message: 'Updated' });

      await callEnvVars(server, {
        resource: 'application',
        action: 'update',
        uuid: APP_UUID,
        key: 'NODE_ENV',
        value: 'production',
        is_buildtime: false,
        is_runtime: true,
      });

      expect(spy).toHaveBeenCalledWith(APP_UUID, {
        key: 'NODE_ENV',
        value: 'production',
        is_buildtime: false,
        is_runtime: true,
        is_literal: true,
      });
    });

    it('refuses resource=service without reaching the client (zod bypassed)', async () => {
      const spy = jest.spyOn(server['client'], 'createServiceEnvVar');

      const result = (await callEnvVars(server, {
        resource: 'service',
        action: 'create',
        uuid: 'svc-uuid',
        key: 'API_KEY',
        value: 'secret',
      })) as { content: Array<{ text: string }> };

      expect(spy).not.toHaveBeenCalled();
      expect(result.content[0].text).toContain('only supports resource=application');
    });

    it('returns key/value error when create is missing required fields', async () => {
      const result = (await callEnvVars(server, {
        resource: 'application',
        action: 'create',
        uuid: APP_UUID,
      })) as { content: Array<{ text: string }> };
      expect(result.content[0].text).toContain('key, value required');
    });
  });

  describe('application tool handler', () => {
    // Regression for #178 — verify the application tool's create_* hand-picks
    // forward build-config and health_check_* fields to the client. Previously
    // these fields were accepted by zod but silently dropped by the hand-pick.

    const callApplication = async (
      srv: CoolifyMcpServer,
      args: Record<string, unknown>,
    ): Promise<unknown> => {
      const tool = (
        srv as unknown as {
          _registeredTools: Record<
            string,
            { handler: (args: Record<string, unknown>, extra: unknown) => Promise<unknown> }
          >;
        }
      )._registeredTools['application'];
      return tool.handler(args, {});
    };

    const baseCreatePublic = {
      action: 'create_public' as const,
      project_uuid: 'ham77e2te16ndrq6h4m2yudn',
      server_uuid: 'sptooo8egv3zz5cdhumih0g1',
      git_repository: 'https://github.com/org/monorepo',
      git_branch: 'main',
      build_pack: 'dockerfile',
      ports_exposes: '3000',
    };

    it('forwards build-config and health_check fields in create_public', async () => {
      const spy = jest
        .spyOn(server['client'], 'createApplicationPublic')
        .mockResolvedValue({ uuid: 'app-1' });

      await callApplication(server, {
        ...baseCreatePublic,
        base_directory: '/apps/api',
        publish_directory: '/dist',
        install_command: 'pnpm install',
        build_command: 'pnpm build',
        start_command: 'node dist/main.js',
        dockerfile_location: '/apps/api/Dockerfile',
        watch_paths: 'apps/api/**',
        health_check_enabled: true,
        health_check_path: '/health',
        health_check_port: 3000,
        health_check_start_period: 60,
      });

      expect(spy).toHaveBeenCalledWith(
        expect.objectContaining({
          base_directory: '/apps/api',
          publish_directory: '/dist',
          install_command: 'pnpm install',
          build_command: 'pnpm build',
          start_command: 'node dist/main.js',
          dockerfile_location: '/apps/api/Dockerfile',
          watch_paths: 'apps/api/**',
          health_check_enabled: true,
          health_check_path: '/health',
          health_check_port: 3000,
          health_check_start_period: 60,
        }),
      );
    });

    it('forwards health_check fields in create_dockerimage (build-config intentionally dropped)', async () => {
      const spy = jest
        .spyOn(server['client'], 'createApplicationDockerImage')
        .mockResolvedValue({ uuid: 'app-4' });

      // Caller passes both healthcheck AND build-config. Coolify's /applications/dockerimage
      // endpoint doesn't accept build-config (pre-built image), so handler must drop those.
      await callApplication(server, {
        action: 'create_dockerimage',
        project_uuid: 'ham77e2te16ndrq6h4m2yudn',
        server_uuid: 'sptooo8egv3zz5cdhumih0g1',
        docker_registry_image_name: 'traefik/whoami',
        ports_exposes: '80',
        // Should be forwarded:
        health_check_enabled: true,
        health_check_path: '/health',
        health_check_port: 80,
        // Should NOT be forwarded (build-config not applicable to prebuilt image):
        base_directory: '/should-be-dropped',
        install_command: 'should-be-dropped',
        dockerfile_location: '/should-be-dropped',
      });

      const forwarded = spy.mock.calls[0]?.[0] as unknown as Record<string, unknown>;
      expect(forwarded).toEqual(
        expect.objectContaining({
          health_check_enabled: true,
          health_check_path: '/health',
          health_check_port: 80,
        }),
      );
      expect(forwarded).not.toHaveProperty('base_directory');
      expect(forwarded).not.toHaveProperty('install_command');
      expect(forwarded).not.toHaveProperty('dockerfile_location');
    });

    it('forwards fields in create_dockerfile', async () => {
      const spy = jest
        .spyOn(server['client'], 'createApplicationDockerfile')
        .mockResolvedValue({ uuid: 'app-5' });

      await callApplication(server, {
        action: 'create_dockerfile',
        project_uuid: 'ham77e2te16ndrq6h4m2yudn',
        server_uuid: 'sptooo8egv3zz5cdhumih0g1',
        dockerfile: 'FROM node:20\nCMD ["node", "index.js"]',
        dockerfile_location: '/Dockerfile',
        ports_exposes: '3000',
        base_directory: '/apps/api',
      });

      expect(spy).toHaveBeenCalledWith(
        expect.objectContaining({
          project_uuid: 'ham77e2te16ndrq6h4m2yudn',
          server_uuid: 'sptooo8egv3zz5cdhumih0g1',
          dockerfile: 'FROM node:20\nCMD ["node", "index.js"]',
          dockerfile_location: '/Dockerfile',
          ports_exposes: '3000',
          base_directory: '/apps/api',
        }),
      );
    });

    it('returns required-param error when create_dockerfile is missing dockerfile', async () => {
      const result = (await callApplication(server, {
        action: 'create_dockerfile',
        project_uuid: 'ham77e2te16ndrq6h4m2yudn',
        server_uuid: 'sptooo8egv3zz5cdhumih0g1',
      })) as { content: Array<{ text: string }> };
      expect(result.content[0].text).toContain('dockerfile required');
    });

    it('forwards dockerfile_target_build through update (PATCH-only)', async () => {
      const spy = jest.spyOn(server['client'], 'updateApplication').mockResolvedValue({} as never);

      await callApplication(server, {
        action: 'update',
        uuid: APP_UUID,
        dockerfile_target_build: 'production',
      });

      expect(spy).toHaveBeenCalledWith(
        APP_UUID,
        expect.objectContaining({ dockerfile_target_build: 'production' }),
      );
      // Confirm the update spread strips routing fields and removed build-source fields.
      const updateData = spy.mock.calls[0]?.[1] as unknown as Record<string, unknown>;
      expect(updateData).not.toHaveProperty('action');
      expect(updateData).not.toHaveProperty('uuid');
    });
  });

  describe('destructive actions removed (Orca fork hardening)', () => {
    const getTool = (
      srv: CoolifyMcpServer,
      name: string,
    ):
      | { handler: (args: Record<string, unknown>, extra: unknown) => Promise<unknown> }
      | undefined =>
      (
        srv as unknown as {
          _registeredTools: Record<
            string,
            { handler: (args: Record<string, unknown>, extra: unknown) => Promise<unknown> }
          >;
        }
      )._registeredTools[name];

    it('application tool has no delete action (client.deleteApplication not called)', async () => {
      const spy = jest.spyOn(server['client'], 'deleteApplication');
      const tool = getTool(server, 'application');
      expect(tool).toBeDefined();
      await tool!.handler({ action: 'delete', uuid: APP_UUID }, {});
      expect(spy).not.toHaveBeenCalled();
    });

    it('application tool has no delete_preview action (client.deleteApplicationPreview not called)', async () => {
      const spy = jest.spyOn(server['client'], 'deleteApplicationPreview');
      const tool = getTool(server, 'application');
      expect(tool).toBeDefined();
      await tool!.handler({ action: 'delete_preview', uuid: APP_UUID, pull_request_id: 1 }, {});
      expect(spy).not.toHaveBeenCalled();
    });

    it('projects tool has no delete action (client.deleteProject not called)', async () => {
      const spy = jest.spyOn(server['client'], 'deleteProject');
      const tool = getTool(server, 'projects');
      expect(tool).toBeDefined();
      await tool!.handler({ action: 'delete', uuid: 'proj-uuid' }, {});
      expect(spy).not.toHaveBeenCalled();
    });

    it('environments tool has no delete action (client.deleteProjectEnvironment not called)', async () => {
      const spy = jest.spyOn(server['client'], 'deleteProjectEnvironment');
      const tool = getTool(server, 'environments');
      expect(tool).toBeDefined();
      await tool!.handler({ action: 'delete', project_uuid: 'proj-uuid', name: 'staging' }, {});
      expect(spy).not.toHaveBeenCalled();
    });

    it('has no restart_project_apps tool', () => {
      expect(getTool(server, 'restart_project_apps')).toBeUndefined();
    });

    it('has no bulk_env_update tool', () => {
      expect(getTool(server, 'bulk_env_update')).toBeUndefined();
    });

    it('has no stop_all_apps tool', () => {
      expect(getTool(server, 'stop_all_apps')).toBeUndefined();
    });

    it('has no redeploy_project tool', () => {
      expect(getTool(server, 'redeploy_project')).toBeUndefined();
    });
  });

  describe('deployment tool handler (#232 essential projection)', () => {
    // Regression for #232: `deployment {action: get, lines: N}` used to call
    // getDeployment(uuid, { includeLogs: true }) and spread the RAW upstream
    // payload into the response — leaking the destination server's
    // logdrain_custom_config bearer token, sentinel_token, webhook secrets,
    // and the full docker_compose/application graph. It must now always go
    // through toDeploymentEssential(), with only the (string) logs attached.

    const callDeployment = async (
      srv: CoolifyMcpServer,
      args: Record<string, unknown>,
    ): Promise<{ content: Array<{ text: string }> }> => {
      const tool = (
        srv as unknown as {
          _registeredTools: Record<
            string,
            { handler: (args: Record<string, unknown>, extra: unknown) => Promise<unknown> }
          >;
        }
      )._registeredTools['deployment'];
      return tool.handler(args, {}) as Promise<{ content: Array<{ text: string }> }>;
    };

    // Mock the raw HTTP layer (not the client) so the test exercises the real
    // CoolifyClient projection logic, not just the mcp-server spread.
    const mockFetch = jest.fn<typeof fetch>();
    let originalFetch: typeof fetch;

    beforeEach(() => {
      originalFetch = global.fetch;
      global.fetch = mockFetch;
    });

    afterEach(() => {
      global.fetch = originalFetch;
      mockFetch.mockReset();
    });

    function mockJsonResponse(data: unknown): Response {
      return {
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Headers({ 'Content-Type': 'application/json' }),
        text: async () => JSON.stringify(data),
      } as Response;
    }

    // A raw upstream deployment payload shaped like real Coolify responses:
    // the full application graph plus the destination server object,
    // including the secrets called out in #232.
    function rawDeploymentWithSecrets(logsEntryCount: number): Record<string, unknown> {
      const logs = JSON.stringify(
        Array.from({ length: logsEntryCount }, (_, i) => ({
          output: `log line ${i}`,
          timestamp: `2026-07-02T00:00:0${i}Z`,
          hidden: false,
        })),
      );
      return {
        id: 1,
        uuid: 'dep-uuid',
        deployment_uuid: 'dep-123',
        application_uuid: APP_UUID,
        application_name: 'test-app',
        server_name: 'test-server',
        status: 'finished',
        commit: 'abc123',
        force_rebuild: false,
        is_webhook: false,
        is_api: true,
        restart_only: false,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        logs,
        // Raw upstream fields that must never leak through the projection:
        application: {
          uuid: APP_UUID,
          docker_compose: 'x'.repeat(5000),
          docker_compose_raw: 'x'.repeat(5000),
          custom_labels: 'a'.repeat(2000),
          manual_webhook_secret_github: 'ghsecret',
          manual_webhook_secret_gitlab: 'glsecret',
        },
        destination: {
          server: {
            uuid: 'server-uuid',
            ip: '1.2.3.4',
            settings: {
              logdrain_custom_config: 'Bearer live-logdrain-token-abc123',
              sentinel_token: 'live-sentinel-token-xyz789',
            },
            proxy: { config: 'y'.repeat(3000) },
          },
        },
      };
    }

    it('returns essential fields + logs only, no leaked secrets or nested graphs', async () => {
      mockFetch.mockResolvedValue(mockJsonResponse(rawDeploymentWithSecrets(5)));

      const result = await callDeployment(server, {
        action: 'get',
        uuid: DEPLOYMENT_UUID,
        lines: 5,
      });
      const text = result.content[0].text;

      expect(text).not.toContain('logdrain');
      expect(text).not.toContain('sentinel_token');
      expect(text).not.toContain('manual_webhook_secret');
      expect(text).not.toContain('docker_compose');
      expect(text).not.toMatch(/"application":\s*{/);
      expect(text).not.toMatch(/"server":\s*{/);
      expect(text).not.toMatch(/"destination":\s*{/);

      const parsed = JSON.parse(text) as { data: Record<string, unknown> };
      expect(parsed.data).toMatchObject({
        uuid: 'dep-uuid',
        application_uuid: APP_UUID,
        application_name: 'test-app',
        server_name: 'test-server',
        status: 'finished',
      });
      expect(typeof parsed.data.logs).toBe('string');
      expect(parsed.data).not.toHaveProperty('application');
      expect(parsed.data).not.toHaveProperty('destination');
      expect(parsed.data).not.toHaveProperty('id');
    });

    it('keeps the response under 20KB even with a bloated upstream payload', async () => {
      mockFetch.mockResolvedValue(mockJsonResponse(rawDeploymentWithSecrets(5)));

      const result = await callDeployment(server, {
        action: 'get',
        uuid: DEPLOYMENT_UUID,
        lines: 5,
      });
      const text = result.content[0].text;

      expect(text.length).toBeLessThan(20_000);
    });
  });

  describe('deploy tool handler', () => {
    // #238 — opt-in `wait` polls the deployment to a terminal status instead
    // of firing-and-forgetting. The no-wait path must stay byte-for-byte
    // identical to the pre-#238 behaviour.

    const callDeploy = async (
      srv: CoolifyMcpServer,
      args: Record<string, unknown>,
    ): Promise<unknown> => {
      const tool = (
        srv as unknown as {
          _registeredTools: Record<
            string,
            { handler: (args: Record<string, unknown>, extra: unknown) => Promise<unknown> }
          >;
        }
      )._registeredTools['deploy'];
      return tool.handler(args, {});
    };

    const essentialDeployment = (
      overrides: Partial<Record<string, unknown>> = {},
    ): Record<string, unknown> => ({
      uuid: 'dep-uuid',
      deployment_uuid: 'dep-uuid',
      application_uuid: APP_UUID,
      application_name: 'my-app',
      status: 'in_progress',
      commit: 'abc123',
      force_rebuild: false,
      is_webhook: false,
      is_api: true,
      created_at: '2026-01-01T10:00:00Z',
      updated_at: '2026-01-01T10:00:00Z',
      ...overrides,
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('no-wait path is unchanged: triggers deploy and returns immediately', async () => {
      const spy = jest
        .spyOn(server['client'], 'deployByTagOrUuid')
        .mockResolvedValue({ deployments: [{ deployment_uuid: 'dep-uuid' }] });
      const pollSpy = jest.spyOn(server['client'], 'getDeployment');

      const result = (await callDeploy(server, { tag_or_uuid: APP_UUID, force: true })) as {
        content: Array<{ text: string }>;
      };

      expect(spy).toHaveBeenCalledWith(APP_UUID, true);
      expect(pollSpy).not.toHaveBeenCalled();
      const parsed = JSON.parse(result.content[0].text);
      expect(parsed.data).toEqual({ deployments: [{ deployment_uuid: 'dep-uuid' }] });
      expect(parsed._actions).toEqual([
        { tool: 'list_deployments', args: {}, hint: 'Check deployment status' },
      ]);
    });

    it('wait: true polls until finished', async () => {
      jest.useFakeTimers();
      jest
        .spyOn(server['client'], 'deployByTagOrUuid')
        .mockResolvedValue({ deployments: [{ deployment_uuid: 'dep-uuid' }] });
      const getDeploymentSpy = jest
        .spyOn(server['client'], 'getDeployment')
        .mockResolvedValueOnce(essentialDeployment({ status: 'in_progress' }) as never)
        .mockResolvedValueOnce(essentialDeployment({ status: 'finished' }) as never);

      const resultPromise = callDeploy(server, { tag_or_uuid: APP_UUID, wait: true }) as Promise<{
        content: Array<{ text: string }>;
      }>;

      await jest.advanceTimersByTimeAsync(5000);
      const result = await resultPromise;

      expect(getDeploymentSpy).toHaveBeenCalledTimes(2);
      const parsed = JSON.parse(result.content[0].text);
      expect(parsed.data.status).toBe('finished');
      expect(parsed.data.deployment_uuid).toBe('dep-uuid');
      expect(parsed.data.logs_tail).toBeUndefined();
    });

    it('wait: true returns a bounded log tail on failure, never the raw payload', async () => {
      jest.useFakeTimers();
      jest
        .spyOn(server['client'], 'deployByTagOrUuid')
        .mockResolvedValue({ deployments: [{ deployment_uuid: 'dep-uuid' }] });
      jest
        .spyOn(server['client'], 'getDeployment')
        .mockImplementation(async (uuid: string, options?: { includeLogs?: boolean }) => {
          if (options?.includeLogs) {
            return {
              ...essentialDeployment({ status: 'failed' }),
              logs: JSON.stringify([{ output: 'build failed: OOM', timestamp: 't1' }]),
              // Fields that would only appear on the raw upstream object —
              // must never leak into the tool response.
              server: { ip: '10.0.0.1', private_key: 'super-secret' },
              application: { env_secret: 'shh' },
            } as never;
          }
          return essentialDeployment({ status: 'failed' }) as never;
        });

      const resultPromise = callDeploy(server, { tag_or_uuid: APP_UUID, wait: true }) as Promise<{
        content: Array<{ text: string }>;
      }>;

      const result = await resultPromise;
      const parsed = JSON.parse(result.content[0].text);

      expect(parsed.data.status).toBe('failed');
      expect(parsed.data.deployment_uuid).toBe('dep-uuid');
      expect(parsed.data.logs_tail).toContain('build failed: OOM');
      expect(result.content[0].text).not.toContain('private_key');
      expect(result.content[0].text).not.toContain('env_secret');
      expect(parsed.data).not.toHaveProperty('server');
      expect(parsed.data).not.toHaveProperty('application');
    });

    it('wait: true returns an explicit timeout with a next-action hint', async () => {
      jest.useFakeTimers();
      jest
        .spyOn(server['client'], 'deployByTagOrUuid')
        .mockResolvedValue({ deployments: [{ deployment_uuid: 'dep-uuid' }] });
      jest
        .spyOn(server['client'], 'getDeployment')
        .mockResolvedValue(essentialDeployment({ status: 'in_progress' }) as never);

      const resultPromise = callDeploy(server, {
        tag_or_uuid: APP_UUID,
        wait: true,
        timeout_seconds: 10,
      }) as Promise<{ content: Array<{ text: string }> }>;

      // Let the poll loop exceed the 10s timeout.
      await jest.advanceTimersByTimeAsync(15_000);
      const result = await resultPromise;
      const parsed = JSON.parse(result.content[0].text);

      expect(parsed.data.status).toBe('in_progress');
      expect(parsed.data.timed_out).toBe(true);
      expect(parsed.data.deployment_uuid).toBe('dep-uuid');
      expect(parsed.data.next_action).toEqual(expect.stringContaining('deployment'));
    });

    it('wait: true watches only the first deployment when a tag triggers several', async () => {
      jest.useFakeTimers();
      jest.spyOn(server['client'], 'deployByTagOrUuid').mockResolvedValue({
        deployments: [{ deployment_uuid: 'dep-1' }, { deployment_uuid: 'dep-2' }],
      });
      const getDeploymentSpy = jest.spyOn(server['client'], 'getDeployment').mockResolvedValue(
        essentialDeployment({
          status: 'finished',
          deployment_uuid: 'dep-1',
          uuid: 'dep-1',
        }) as never,
      );

      const resultPromise = callDeploy(server, { tag_or_uuid: APP_UUID, wait: true }) as Promise<{
        content: Array<{ text: string }>;
      }>;
      const result = await resultPromise;
      const parsed = JSON.parse(result.content[0].text);

      expect(getDeploymentSpy).toHaveBeenCalledWith('dep-1');
      expect(getDeploymentSpy).not.toHaveBeenCalledWith('dep-2');
      expect(parsed.data.deployment_uuid).toBe('dep-1');
      expect(parsed.data.additional_deployment_uuids).toEqual(['dep-2']);
    });
  });

  describe('artifact tool (artifact deployer proxy)', () => {
    const DEPLOYER = 'http://deployer.test';
    type Registered = {
      handler: (args: Record<string, unknown>, extra: unknown) => Promise<unknown>;
      inputSchema: {
        safeParse: (v: unknown) => { success: boolean; data?: Record<string, unknown> };
      };
    };
    const getTool = (srv: CoolifyMcpServer): Registered =>
      (srv as unknown as { _registeredTools: Record<string, Registered> })._registeredTools[
        'artifact'
      ];
    const callArtifactRaw = async (
      srv: CoolifyMcpServer,
      args: Record<string, unknown>,
    ): Promise<{ content: Array<{ text: string }>; isError?: boolean }> =>
      (await getTool(srv).handler(args, {})) as {
        content: Array<{ text: string }>;
        isError?: boolean;
      };
    const callArtifact = async (
      srv: CoolifyMcpServer,
      args: Record<string, unknown>,
    ): Promise<string> => {
      const res = (await getTool(srv).handler(args, {})) as { content: Array<{ text: string }> };
      return res.content[0].text;
    };
    const jsonResponse = (status: number, body: unknown): Response =>
      new Response(JSON.stringify(body), {
        status,
        headers: { 'Content-Type': 'application/json' },
      });

    let deployerServer: CoolifyMcpServer;
    let fetchSpy: jest.SpiedFunction<typeof fetch>;

    beforeEach(() => {
      deployerServer = new CoolifyMcpServer({
        baseUrl: 'http://localhost:3000',
        accessToken: 'test-token',
        deployerUrl: DEPLOYER,
      });
      fetchSpy = jest.spyOn(globalThis, 'fetch');
    });

    afterEach(() => {
      fetchSpy.mockRestore();
    });

    const SHA = 'a'.repeat(64);

    it('keeps the schema strict: unknown keys are rejected', () => {
      const { inputSchema } = getTool(deployerServer);
      const base = { action: 'append', upload_id: 'u1', index: 0, total: 1, text: 'x' };
      expect(inputSchema.safeParse(base).success).toBe(true);
      expect(inputSchema.safeParse({ ...base, bogus: 'eA==' }).success).toBe(false);
    });

    it('upload_url forwards body to POST /v1/uploads/{id}/remote', async () => {
      const reply = { url: 'https://s3.test/b', fields: { key: 'k' }, expires_in: 900 };
      fetchSpy.mockResolvedValueOnce(jsonResponse(200, reply));
      const res = await callArtifactRaw(deployerServer, {
        action: 'upload_url',
        upload_id: 'u1',
        path: 'img/a.png',
        size: 1234,
        sha256: SHA,
      });
      expect(res.isError).toBeUndefined();
      expect(JSON.parse(res.content[0].text)).toEqual(reply);
      const [url, init] = fetchSpy.mock.calls[0];
      expect(String(url)).toBe(`${DEPLOYER}/v1/uploads/u1/remote`);
      expect((init as RequestInit).method).toBe('POST');
      expect(JSON.parse((init as RequestInit).body as string)).toEqual({
        path: 'img/a.png',
        size: 1234,
        sha256: SHA,
      });
    });

    it('upload_url validates sha256 and size', async () => {
      const { inputSchema } = getTool(deployerServer);
      const base = { action: 'upload_url', upload_id: 'u1', path: 'a.png', size: 10, sha256: SHA };
      expect(inputSchema.safeParse(base).success).toBe(true);
      expect(inputSchema.safeParse({ ...base, size: 10_485_760 }).success).toBe(true);
      for (const bad of [
        { sha256: 'A'.repeat(64) },
        { sha256: 'a'.repeat(63) },
        { sha256: 'a'.repeat(65) },
        { sha256: 'g'.repeat(64) },
        { size: 0 },
        { size: -1 },
        { size: 1.5 },
        { size: 10_485_761 },
      ]) {
        expect(inputSchema.safeParse({ ...base, ...bad }).success).toBe(false);
      }
      for (const key of ['path', 'size', 'sha256', 'upload_id']) {
        const args: Record<string, unknown> = { ...base };
        delete args[key];
        const res = await callArtifactRaw(deployerServer, args);
        expect(res.isError).toBe(true);
        expect(res.content[0].text).toContain(key);
      }
      expect(fetchSpy).not.toHaveBeenCalled();
    });

    it.each([
      ['b64 without sha256', { b64: 'eA==' }],
      ['sha256 without b64', { sha256: SHA }],
      ['text with b64', { text: 'x', b64: 'eA==', sha256: SHA }],
      ['text with empty b64 and sha256', { text: 'x', b64: '', sha256: SHA }],
      ['empty sha256', { b64: 'eA==', sha256: '' }],
      ['neither text nor b64', {}],
    ])(
      'append rejects %s at the schema and in the handler, with no HTTP call',
      async (_n, extra) => {
        const args = { action: 'append', upload_id: 'u1', index: 0, total: 1, ...extra };
        expect(getTool(deployerServer).inputSchema.safeParse(args).success).toBe(false);
        const res = await callArtifactRaw(deployerServer, args);
        expect(res.isError).toBe(true);
        expect(fetchSpy).not.toHaveBeenCalled();
      },
    );

    it('append with text and empty b64 is rejected by the schema; the handler never sends b64', async () => {
      const args = { action: 'append', upload_id: 'u1', index: 0, total: 1, text: 'x', b64: '' };
      expect(getTool(deployerServer).inputSchema.safeParse(args).success).toBe(false);
      fetchSpy.mockResolvedValueOnce(jsonResponse(200, {}));
      await callArtifactRaw(deployerServer, args);
      const [, init] = fetchSpy.mock.calls[0];
      expect(JSON.parse((init as RequestInit).body as string)).toEqual({
        path: 'index.html',
        index: 0,
        total: 1,
        text: 'x',
      });
    });

    it('append forwards a text-only part', async () => {
      fetchSpy.mockResolvedValueOnce(
        jsonResponse(200, { path: 'index.html', received: 1, total: 1 }),
      );
      const args = { action: 'append', upload_id: 'u1', index: 0, total: 1, text: '<html>' };
      expect(getTool(deployerServer).inputSchema.safeParse(args).success).toBe(true);
      const res = await callArtifactRaw(deployerServer, args);
      expect(res.isError).toBeUndefined();
      const [, init] = fetchSpy.mock.calls[0];
      expect(JSON.parse((init as RequestInit).body as string)).toEqual({
        path: 'index.html',
        index: 0,
        total: 1,
        text: '<html>',
      });
    });

    it('append forwards b64+sha256', async () => {
      fetchSpy.mockResolvedValueOnce(jsonResponse(200, { path: 'a.png', received: 1, total: 2 }));
      const res = await callArtifactRaw(deployerServer, {
        action: 'append',
        upload_id: 'u1',
        path: 'a.png',
        index: 0,
        total: 2,
        b64: 'eA==',
        sha256: SHA,
      });
      expect(res.isError).toBeUndefined();
      const [url, init] = fetchSpy.mock.calls[0];
      expect(String(url)).toBe(`${DEPLOYER}/v1/uploads/u1/parts`);
      expect((init as RequestInit).method).toBe('PUT');
      expect(JSON.parse((init as RequestInit).body as string)).toEqual({
        path: 'a.png',
        index: 0,
        total: 2,
        b64: 'eA==',
        sha256: SHA,
      });
    });

    it('append rejects oversize b64 and a malformed sha256', () => {
      const { inputSchema } = getTool(deployerServer);
      const base = {
        action: 'append',
        upload_id: 'u1',
        index: 0,
        total: 1,
        b64: 'A'.repeat(349_528),
        sha256: SHA,
      };
      expect(inputSchema.safeParse(base).success).toBe(true);
      expect(inputSchema.safeParse({ ...base, b64: 'A'.repeat(349_529) }).success).toBe(false);
      expect(inputSchema.safeParse({ ...base, sha256: 'XYZ' }).success).toBe(false);
    });

    it.each([
      ['part_checksum', 422, { action: 'append', index: 0, total: 1, b64: 'eA==', sha256: SHA }],
      ['too_large', 413, { action: 'append', index: 0, total: 1, b64: 'eA==', sha256: SHA }],
      ['uploads_disabled', 503, { action: 'upload_url', path: 'a.png', size: 1, sha256: SHA }],
      ['s3_error', 502, { action: 'upload_url', path: 'a.png', size: 1, sha256: SHA }],
      ['remote_missing', 422, { action: 'commit' }],
      ['remote_mismatch', 422, { action: 'commit' }],
      ['busy', 503, { action: 'commit' }],
    ])('surfaces deployer code %s verbatim with isError', async (code, status, args) => {
      fetchSpy.mockResolvedValueOnce(jsonResponse(status, { error: code, message: 'm' }));
      const res = await callArtifactRaw(deployerServer, { upload_id: 'u1', ...args });
      expect(res.isError).toBe(true);
      expect(res.content[0].text).toBe(`Error: ${code}: m`);
    });

    it('begin -> append -> commit forwards bodies to the deployer routes', async () => {
      fetchSpy
        .mockResolvedValueOnce(jsonResponse(201, { upload_id: 'u1', expires_in_seconds: 900 }))
        .mockResolvedValueOnce(jsonResponse(200, { path: 'index.html', received: 1, total: 2 }))
        .mockResolvedValueOnce(
          jsonResponse(202, {
            url: 'https://x.tools.orca-internal.net',
            app_uuid: 'a1',
            deployment_uuid: 'd1',
            commit_sha: 'abc',
          }),
        );

      const begin = await callArtifact(deployerServer, {
        action: 'begin',
        name: 'x',
        owner: 'me@orca.security',
        mode: 'create',
      });
      expect(JSON.parse(begin).upload_id).toBe('u1');
      await callArtifact(deployerServer, {
        action: 'append',
        upload_id: 'u1',
        index: 0,
        total: 2,
        text: '<html>',
      });
      const commit = await callArtifact(deployerServer, { action: 'commit', upload_id: 'u1' });
      expect(JSON.parse(commit).deployment_uuid).toBe('d1');

      const calls = fetchSpy.mock.calls.map(([url, init]: [unknown, RequestInit?]) => ({
        url: String(url),
        method: (init as RequestInit).method,
        body: JSON.parse((init as RequestInit).body as string),
      }));
      expect(calls).toEqual([
        {
          url: `${DEPLOYER}/v1/uploads`,
          method: 'POST',
          body: { name: 'x', owner: 'me@orca.security', mode: 'create' },
        },
        {
          url: `${DEPLOYER}/v1/uploads/u1/parts`,
          method: 'PUT',
          body: { path: 'index.html', index: 0, total: 2, text: '<html>' },
        },
        { url: `${DEPLOYER}/v1/uploads/u1/commit`, method: 'POST', body: {} },
      ]);
    });

    it('status GETs the deployment', async () => {
      fetchSpy.mockResolvedValueOnce(jsonResponse(200, { status: 'finished' }));
      const text = await callArtifact(deployerServer, { action: 'status', deployment_uuid: 'd1' });
      expect(JSON.parse(text).status).toBe('finished');
      const [url, init] = fetchSpy.mock.calls[0];
      expect(String(url)).toBe(`${DEPLOYER}/v1/deployments/d1`);
      expect((init as RequestInit).method).toBe('GET');
    });

    it('surfaces the deployer error and message verbatim', async () => {
      fetchSpy.mockResolvedValueOnce(
        jsonResponse(409, { error: 'name_taken', message: 'app x already exists' }),
      );
      const text = await callArtifact(deployerServer, {
        action: 'begin',
        name: 'x',
        owner: 'me@orca.security',
        mode: 'create',
      });
      expect(text).toContain('name_taken: app x already exists');
    });

    it('reports a network failure as deployer unreachable', async () => {
      fetchSpy.mockRejectedValueOnce(new TypeError('connect ECONNREFUSED'));
      const text = await callArtifact(deployerServer, { action: 'commit', upload_id: 'u1' });
      expect(text).toContain(`deployer unreachable at ${DEPLOYER}: connect ECONNREFUSED`);
    });

    it.each([
      ['begin', { name: 'x' }, 'owner, mode'],
      ['append', { upload_id: 'u1', text: 't' }, 'index, total'],
      ['commit', {}, 'upload_id'],
      ['status', {}, 'deployment_uuid'],
    ])('%s with missing args names them and makes no HTTP call', async (action, args, missing) => {
      const text = await callArtifact(deployerServer, { action, ...args });
      expect(text).toContain(missing);
      expect(fetchSpy).not.toHaveBeenCalled();
    });

    it.each([
      ['upload_id', 'commit', '..'],
      ['upload_id', 'commit', 'a/b'],
      ['deployment_uuid', 'status', '..'],
      ['deployment_uuid', 'status', 'a-b'],
    ])('rejects a path-traversal style %s (%s: %s)', (key, action, value) => {
      const { inputSchema } = getTool(deployerServer);
      expect(inputSchema.safeParse({ action, [key]: value }).success).toBe(false);
      expect(inputSchema.safeParse({ action, [key]: 'abc123' }).success).toBe(true);
    });

    it.each([
      ['index', 1.5],
      ['index', -1],
      ['total', 1.5],
      ['total', 0],
      ['total', -1],
    ])('rejects %s = %s', (key, value) => {
      const { inputSchema } = getTool(deployerServer);
      const base = { action: 'append', upload_id: 'u1', index: 0, total: 1, text: 'x' };
      expect(inputSchema.safeParse({ ...base, [key]: value }).success).toBe(false);
    });

    it('treats an empty string as a missing required arg', async () => {
      const res = await callArtifactRaw(deployerServer, {
        action: 'begin',
        name: '',
        owner: 'me@orca.security',
        mode: 'create',
      });
      expect(res.content[0].text).toContain('name');
      expect(res.isError).toBe(true);
      expect(fetchSpy).not.toHaveBeenCalled();
    });

    it('sets isError on failures only', async () => {
      fetchSpy
        .mockResolvedValueOnce(jsonResponse(409, { error: 'name_taken', message: 'm' }))
        .mockResolvedValueOnce(jsonResponse(200, { status: 'finished' }));
      const failed = await callArtifactRaw(deployerServer, {
        action: 'status',
        deployment_uuid: 'd1',
      });
      expect(failed.isError).toBe(true);
      expect(failed.content[0].text).toBe('Error: name_taken: m');
      const ok = await callArtifactRaw(deployerServer, { action: 'status', deployment_uuid: 'd1' });
      expect(ok.isError).toBeUndefined();
      expect((await callArtifactRaw(server, { action: 'commit', upload_id: 'u' })).isError).toBe(
        true,
      );
    });

    it('without DEPLOYER_URL returns a clear error and no HTTP call', async () => {
      const text = await callArtifact(server, { action: 'commit', upload_id: 'u1' });
      expect(text).toContain('DEPLOYER_URL not configured');
      expect(fetchSpy).not.toHaveBeenCalled();
    });

    describe('kind "app"', () => {
      const manifest = { name: 'myapp', port: 3000, secret_names: ['DB_PASSWORD'] };
      const beginArgs = {
        action: 'begin',
        kind: 'app',
        manifest,
        app_zip_size: 1234,
        app_zip_sha256: SHA,
      };

      it('refuses_secret_values_in_manifest with zero HTTP requests', async () => {
        const cases: Array<Record<string, unknown>> = [
          { ...beginArgs, secrets: { A: 'x' } },
          { ...beginArgs, secret_values: { A: 'x' } },
          { ...beginArgs, password: 'x' },
          { ...beginArgs, manifest: { ...manifest, secrets: { A: 'x' } } },
          { ...beginArgs, manifest: { ...manifest, secret_values: { A: 'x' } } },
          { ...beginArgs, manifest: { ...manifest, password: 'x' } },
          { ...beginArgs, manifest: { ...manifest, env: { STRIPE_API_KEY: 'x' } } },
          { ...beginArgs, manifest: { ...manifest, env: { DB_PASSWORD: 'x' } } },
          { ...beginArgs, manifest: { ...manifest, env: { MY_TOKEN: 'x' } } },
          { ...beginArgs, manifest: { ...manifest, env: { APP_SECRET: 'x' } } },
          { ...beginArgs, manifest: { ...manifest, env: { SSH_PRIVATE_KEY: 'x' } } },
        ];
        for (const c of cases) {
          const res = await callArtifactRaw(deployerServer, c);
          expect(res.isError).toBe(true);
          expect(res.content[0].text).toMatch(/refused/);
        }
        const { inputSchema } = getTool(deployerServer);
        expect(inputSchema.safeParse({ ...beginArgs, secrets: { A: 'x' } }).success).toBe(false);
        expect(fetchSpy).not.toHaveBeenCalled();
      });

      it('app_flow_returns_review_url', async () => {
        fetchSpy
          .mockResolvedValueOnce(jsonResponse(200, { apps_mode: 'on', static: true }))
          .mockResolvedValueOnce(
            jsonResponse(201, {
              upload_id: 'up1',
              upload_url: 'https://s3.test/b',
              fields: { key: 'k' },
              expires_in: 900,
            }),
          )
          .mockResolvedValueOnce(
            jsonResponse(202, {
              deploy_id: 'd1',
              name: 'myapp',
              state: 'awaiting_approval',
              review_url: 'https://deployer.test/ui/review/tok',
              url: 'https://myapp.apps.tools.orca-internal.net',
            }),
          );
        const begin = JSON.parse(await callArtifact(deployerServer, beginArgs));
        expect(begin.upload_url).toBe('https://s3.test/b');
        expect(begin.fields).toEqual({ key: 'k' });
        expect(begin.instructions).toMatch(/multipart\/form-data/);
        expect(begin.instructions).toMatch(/LAST/);
        const [beginUrl, beginInit] = fetchSpy.mock.calls[1];
        expect(String(beginUrl)).toBe(`${DEPLOYER}/v1/apps/uploads`);
        expect(JSON.parse((beginInit as RequestInit).body as string)).toEqual({
          manifest,
          size: 1234,
          sha256: SHA,
        });
        const commit = JSON.parse(
          await callArtifact(deployerServer, { action: 'commit', kind: 'app', upload_id: 'up1' }),
        );
        expect(commit.review_url).toBe('https://deployer.test/ui/review/tok');
        expect(String(fetchSpy.mock.calls[2][0])).toBe(`${DEPLOYER}/v1/apps/uploads/up1/commit`);
      });

      describe('schedules', () => {
        const command = 'python sync.py --full';
        const job = { name: 'nightly-sync', cron: '0 3 * * *', command };
        const caps = (extra: Record<string, unknown> = {}): Response =>
          jsonResponse(200, { apps_mode: 'on', static: true, ...extra });
        const slot = (): Response => jsonResponse(201, { upload_id: 'up1' });

        // Goes through the schema, as the SDK does, so unknown keys and defaults show up.
        const beginWith = async (
          extra: Record<string, unknown>,
        ): Promise<Record<string, unknown>> => {
          fetchSpy.mockResolvedValueOnce(caps({ schedules: true })).mockResolvedValueOnce(slot());
          const parsed = getTool(deployerServer).inputSchema.safeParse({
            ...beginArgs,
            manifest: { ...manifest, ...extra },
          });
          expect(parsed.success).toBe(true);
          const res = await callArtifactRaw(deployerServer, parsed.data!);
          expect(res.isError).toBeUndefined();
          return JSON.parse((fetchSpy.mock.calls[1][1] as RequestInit).body as string).manifest;
        };

        it('jobs reach the deployer unchanged', async () => {
          const schedules = [job, { ...job, name: 'weekly', cron: '30 6 * * 1', timeout_s: 600 }];
          expect(await beginWith({ schedules })).toEqual({ ...manifest, schedules });
        });

        it('left out stays left out, so the app keeps its jobs', async () => {
          expect(await beginWith({})).not.toHaveProperty('schedules');
        });

        it('an empty list is sent as [], which removes the jobs', async () => {
          expect((await beginWith({ schedules: [] })).schedules).toEqual([]);
        });

        it('the schema accepts only strict job objects', () => {
          const { inputSchema } = getTool(deployerServer);
          const ok = (schedules: unknown): boolean =>
            inputSchema.safeParse({ ...beginArgs, manifest: { ...manifest, schedules } }).success;
          expect(ok([job])).toBe(true);
          expect(ok([{ ...job, user: 'root' }])).toBe(false);
          expect(ok([{ name: 'a', cron: '0 3 * * *' }])).toBe(false);
          expect(ok([{ ...job, timeout_s: 1.5 }])).toBe(false);
          expect(ok(null)).toBe(false);
          expect(ok(job)).toBe(false);
        });

        const begin = async (
          extra: Record<string, unknown>,
          schedules: unknown[],
        ): Promise<{ content: Array<{ text: string }>; isError?: boolean }> => {
          fetchSpy.mockResolvedValueOnce(caps(extra)).mockResolvedValueOnce(slot());
          return callArtifactRaw(deployerServer, {
            ...beginArgs,
            manifest: { ...manifest, schedules },
          });
        };

        const expectRefused = (res: {
          content: Array<{ text: string }>;
          isError?: boolean;
        }): string => {
          const text = res.content[0].text;
          expect(res.isError).toBe(true);
          expect(text).toMatch(/scheduled jobs are not turned on yet/i);
          expect(text).toContain("leaving manifest.schedules out keeps the app's current jobs");
          expect(text).not.toContain('without them');
          expect(text).not.toContain(command);
          expect(fetchSpy).toHaveBeenCalledTimes(1);
          return text;
        };

        it.each([
          ['a non-empty list', [job]],
          ['an empty list', []],
        ])('capability missing refuses %s before any upload slot', async (_label, schedules) => {
          expect(expectRefused(await begin({}, schedules))).not.toContain('[]');
        });

        it('capability false refuses a non-empty list and says [] removes the jobs', async () => {
          const text = expectRefused(await begin({ schedules: false }, [job]));
          expect(text).toContain('[] removes them');
        });

        it.each([
          ['false lets [] through, so jobs can be removed', false, []],
          ['true lets [] through', true, []],
          ['true lets a non-empty list through', true, [job]],
        ])('capability %s', async (_label, capability, schedules) => {
          const res = await begin({ schedules: capability }, schedules);
          expect(res.isError).toBeUndefined();
          const body = JSON.parse((fetchSpy.mock.calls[1][1] as RequestInit).body as string);
          expect(body.manifest.schedules).toEqual(schedules);
        });

        it('tells the model to check status with the deploy_id from commit', () => {
          const tool = getTool(deployerServer) as unknown as {
            description: string;
            inputSchema: { shape: { deploy_id: { description?: string } } };
          };
          expect(tool.description).toContain('the deploy_id returned by commit');
          expect(tool.inputSchema.shape.deploy_id.description).toContain(
            'the deploy_id returned by commit',
          );
        });

        it('without schedules an older deployer works as before', async () => {
          fetchSpy.mockResolvedValueOnce(caps()).mockResolvedValueOnce(slot());
          const res = await callArtifactRaw(deployerServer, beginArgs);
          expect(res.isError).toBeUndefined();
          expect(fetchSpy).toHaveBeenCalledTimes(2);
        });

        const appStatus = async (
          deploy: Record<string, unknown>,
        ): Promise<Record<string, unknown>> => {
          fetchSpy
            .mockResolvedValueOnce(jsonResponse(200, { name: 'myapp' }))
            .mockResolvedValueOnce(jsonResponse(200, deploy));
          return JSON.parse(
            await callArtifact(deployerServer, {
              action: 'app_status',
              name: 'myapp',
              deploy_id: 'd1',
            }),
          ).deploy;
        };

        it('explains schedules_failed next to the warnings', async () => {
          const deploy = await appStatus({ state: 'live', warnings: ['schedules_failed'] });
          expect(deploy.warnings).toEqual(['schedules_failed']);
          expect(deploy.schedules_failed).toBe(
            'The app is live, but its scheduled jobs could not be updated; redeploy to try again.',
          );
        });

        it.each([
          ['no warnings', { state: 'live', warnings: [] }],
          ['another warning', { state: 'live', warnings: ['other'] }],
          ['an older deployer', { state: 'live' }],
          ['a deploy that is not live', { state: 'failed', warnings: ['schedules_failed'] }],
        ])('adds no sentence for %s', async (_label, deploy) => {
          expect(await appStatus(deploy)).toEqual(deploy);
        });
      });

      it('app_status_has_no_logs', async () => {
        fetchSpy
          .mockResolvedValueOnce(jsonResponse(200, { name: 'myapp', status: 'running' }))
          .mockResolvedValueOnce(jsonResponse(200, { name: 'myapp', status: 'running' }))
          .mockResolvedValueOnce(
            jsonResponse(200, {
              state: 'live',
              logs_url: 'https://deployer.test/ui/apps/myapp/logs',
            }),
          );
        const a = JSON.parse(
          await callArtifact(deployerServer, { action: 'app_status', name: 'myapp' }),
        );
        expect(a.app.name).toBe('myapp');
        const b = JSON.parse(
          await callArtifact(deployerServer, {
            action: 'app_status',
            name: 'myapp',
            deploy_id: 'd1',
          }),
        );
        expect(b.deploy.state).toBe('live');
        const urls = fetchSpy.mock.calls.map((c) => String(c[0]));
        expect(urls).toEqual([
          `${DEPLOYER}/v1/apps/myapp`,
          `${DEPLOYER}/v1/apps/myapp`,
          `${DEPLOYER}/v1/apps/myapp/deploys/d1`,
        ]);
        expect(urls.some((u) => /\/logs$|restart/.test(u))).toBe(false);
        const { inputSchema } = getTool(deployerServer);
        expect(inputSchema.safeParse({ action: 'logs', name: 'myapp' }).success).toBe(false);
        expect(inputSchema.safeParse({ action: 'restart', name: 'myapp' }).success).toBe(false);
      });

      it('apps_mode_off_refused', async () => {
        fetchSpy.mockResolvedValueOnce(jsonResponse(200, { apps_mode: 'off', static: true }));
        const res = await callArtifactRaw(deployerServer, beginArgs);
        expect(res.isError).toBe(true);
        expect(res.content[0].text).toMatch(/switched off/);
        expect(fetchSpy).toHaveBeenCalledTimes(1);
      });

      it('static_flow_unchanged: kind static and omitted both hit /v1/uploads', async () => {
        fetchSpy.mockImplementation(() => Promise.resolve(jsonResponse(200, { upload_id: 'u' })));
        await callArtifact(deployerServer, {
          action: 'begin',
          name: 'a',
          owner: 'o',
          mode: 'create',
        });
        await callArtifact(deployerServer, {
          action: 'begin',
          kind: 'static',
          name: 'a',
          owner: 'o',
          mode: 'create',
        });
        expect(fetchSpy.mock.calls.map((c) => String(c[0]))).toEqual([
          `${DEPLOYER}/v1/uploads`,
          `${DEPLOYER}/v1/uploads`,
        ]);
      });
    });
  });

  describe('tool registry hardening (Orca fork — obot gateway has no tool filter)', () => {
    // The obot gateway that hosts this server turned out to have NO per-server
    // tool filter, so the fork itself is the enforcement layer: only these 16
    // tools may ever be registered. This is an exact-set assertion (not just
    // absence checks) so that adding a new tool registration without updating
    // this allowlist fails loudly.
    const EXPECTED_TOOLS = [
      'get_version',
      'get_infrastructure_overview',
      'diagnose_app',
      'find_issues',
      'list_servers',
      'projects',
      'environments',
      'list_applications',
      'application',
      'application_logs',
      'deploy',
      'list_deployments',
      'deployment',
      'env_vars',
      'control',
      'artifact',
    ].sort();

    it('registers exactly the 16 intended tools — no more, no less', () => {
      const registeredNames = Object.keys(
        (server as unknown as { _registeredTools: Record<string, unknown> })._registeredTools,
      ).sort();

      expect(registeredNames).toHaveLength(16);
      expect(registeredNames).toEqual(EXPECTED_TOOLS);
    });
  });
});

describe('truncateLogs', () => {
  // Plain text log tests
  it('should return logs unchanged when within limits', () => {
    const logs = 'line1\nline2\nline3';
    const result = truncateLogs(logs, 200, 50000);
    expect(result.logs).toBe(logs);
    expect(result.total).toBe(3);
  });

  it('should truncate to last N lines', () => {
    const logs = 'line1\nline2\nline3\nline4\nline5';
    const result = truncateLogs(logs, 3, 50000);
    expect(result.logs).toBe('line3\nline4\nline5');
    expect(result.total).toBe(5);
    expect(result.showing_start).toBe(3);
    expect(result.showing_end).toBe(5);
  });

  it('should truncate by character limit when lines are huge', () => {
    const hugeLine = 'x'.repeat(100);
    const logs = `${hugeLine}\n${hugeLine}\n${hugeLine}`;
    const result = truncateLogs(logs, 200, 50);
    expect(result.logs.length).toBeLessThanOrEqual(50);
    expect(result.logs.startsWith('...[truncated]...')).toBe(true);
  });

  it('should not add truncation prefix when under char limit', () => {
    const logs = 'line1\nline2\nline3';
    const result = truncateLogs(logs, 200, 50000);
    expect(result.logs.startsWith('...[truncated]...')).toBe(false);
  });

  it('should handle empty logs', () => {
    const result = truncateLogs('', 200, 50000);
    expect(result.logs).toBe('');
  });

  it('should use default limits when not specified', () => {
    const logs = 'line1\nline2';
    const result = truncateLogs(logs);
    expect(result.logs).toBe(logs);
  });

  it('should respect custom line limit', () => {
    const lines = Array.from({ length: 300 }, (_, i) => `line${i + 1}`).join('\n');
    const result = truncateLogs(lines, 50, 50000);
    const resultLines = result.logs.split('\n');
    expect(resultLines.length).toBe(50);
    expect(resultLines[0]).toBe('line251');
    expect(resultLines[49]).toBe('line300');
  });

  it('should respect custom char limit', () => {
    const logs = 'x'.repeat(1000);
    const result = truncateLogs(logs, 200, 100);
    expect(result.logs.length).toBe(100);
  });

  // Pagination tests (plain text)
  it('should paginate plain text logs (page 2 = older entries)', () => {
    const logs = Array.from({ length: 30 }, (_, i) => `line${i + 1}`).join('\n');
    const page1 = truncateLogs(logs, 10, 50000, 1);
    const page2 = truncateLogs(logs, 10, 50000, 2);
    const page3 = truncateLogs(logs, 10, 50000, 3);
    expect(page1.logs).toContain('line30');
    expect(page1.logs).toContain('line21');
    expect(page1.logs).not.toContain('line20');
    expect(page2.logs).toContain('line20');
    expect(page2.logs).toContain('line11');
    expect(page2.logs).not.toContain('line10');
    expect(page3.logs).toContain('line10');
    expect(page3.logs).toContain('line1');
    expect(page1.showing_start).toBe(21);
    expect(page1.showing_end).toBe(30);
  });

  // JSON array format tests (Coolify deployment logs)
  it('should parse JSON array logs and return last N visible entries', () => {
    const entries = [
      { output: 'Building...', timestamp: '2026-01-01T00:00:01Z', hidden: false },
      { output: 'docker pull', timestamp: '2026-01-01T00:00:02Z', hidden: true },
      { output: 'Compiling...', timestamp: '2026-01-01T00:00:03Z', hidden: false },
      { output: 'Done.', timestamp: '2026-01-01T00:00:04Z', hidden: false },
    ];
    const result = truncateLogs(JSON.stringify(entries), 2, 50000);
    expect(result.logs).toContain('Compiling...');
    expect(result.logs).toContain('Done.');
    expect(result.logs).not.toContain('Building...');
    expect(result.logs).not.toContain('docker pull');
    expect(result.total).toBe(3); // 3 visible entries
  });

  it('should filter hidden entries from JSON logs', () => {
    const entries = [
      { output: 'visible1', timestamp: '2026-01-01T00:00:01Z', hidden: false },
      { output: 'hidden1', timestamp: '2026-01-01T00:00:02Z', hidden: true },
      { output: 'hidden2', timestamp: '2026-01-01T00:00:03Z', hidden: true },
      { output: 'visible2', timestamp: '2026-01-01T00:00:04Z', hidden: false },
    ];
    const result = truncateLogs(JSON.stringify(entries), 200, 50000);
    expect(result.logs).toContain('visible1');
    expect(result.logs).toContain('visible2');
    expect(result.logs).not.toContain('hidden1');
    expect(result.logs).not.toContain('hidden2');
  });

  it('should format JSON log entries with timestamp and output', () => {
    const entries = [
      { output: 'Starting deploy', timestamp: '2026-01-01T10:00:00Z', hidden: false },
    ];
    const result = truncateLogs(JSON.stringify(entries), 200, 50000);
    expect(result.logs).toBe('[2026-01-01T10:00:00Z] Starting deploy');
  });

  it('should paginate JSON logs (page 2 = older entries)', () => {
    const entries = Array.from({ length: 30 }, (_, i) => ({
      output: `step ${i + 1}`,
      timestamp: `2026-01-01T00:00:${String(i).padStart(2, '0')}Z`,
      hidden: false,
    }));
    const page1 = truncateLogs(JSON.stringify(entries), 10, 50000, 1);
    const page2 = truncateLogs(JSON.stringify(entries), 10, 50000, 2);
    expect(page1.logs).toContain('step 30');
    expect(page1.logs).toContain('step 21');
    expect(page1.logs).not.toContain('step 20');
    expect(page2.logs).toContain('step 20');
    expect(page2.logs).toContain('step 11');
    expect(page2.logs).not.toContain('step 10');
    expect(page1.total).toBe(30);
    expect(page1.showing_start).toBe(21);
    expect(page1.showing_end).toBe(30);
    expect(page2.showing_start).toBe(11);
    expect(page2.showing_end).toBe(20);
  });

  it('should return metadata with total and showing range', () => {
    const entries = Array.from({ length: 50 }, (_, i) => ({
      output: `step ${i}`,
      timestamp: `2026-01-01T00:00:${String(i).padStart(2, '0')}Z`,
      hidden: false,
    }));
    const result = truncateLogs(JSON.stringify(entries), 10, 50000);
    expect(result.total).toBe(50);
    expect(result.showing_start).toBe(41);
    expect(result.showing_end).toBe(50);
  });
});

// =============================================================================
// Action Generators Tests
// =============================================================================

describe('getApplicationActions', () => {
  it('should return view logs action for all apps', () => {
    const actions = getApplicationActions(APP_UUID, 'stopped');
    expect(actions).toContainEqual({
      tool: 'application_logs',
      args: { uuid: APP_UUID },
      hint: 'View logs',
    });
  });

  it('should return restart/stop actions for running apps', () => {
    const actions = getApplicationActions(APP_UUID, 'running');
    expect(actions).toContainEqual({
      tool: 'control',
      args: { resource: 'application', action: 'restart', uuid: APP_UUID },
      hint: 'Restart',
    });
    expect(actions).toContainEqual({
      tool: 'control',
      args: { resource: 'application', action: 'stop', uuid: APP_UUID },
      hint: 'Stop',
    });
  });

  it('should return start action for stopped apps', () => {
    const actions = getApplicationActions(APP_UUID, 'stopped');
    expect(actions).toContainEqual({
      tool: 'control',
      args: { resource: 'application', action: 'start', uuid: APP_UUID },
      hint: 'Start',
    });
  });

  it('should handle running:healthy status', () => {
    const actions = getApplicationActions(APP_UUID, 'running:healthy');
    expect(actions.some((a) => a.hint === 'Restart')).toBe(true);
    expect(actions.some((a) => a.hint === 'Stop')).toBe(true);
  });

  it('should handle undefined status', () => {
    const actions = getApplicationActions(APP_UUID, undefined);
    expect(actions).toContainEqual({
      tool: 'control',
      args: { resource: 'application', action: 'start', uuid: APP_UUID },
      hint: 'Start',
    });
  });
});

describe('getDeploymentActions', () => {
  it('should return cancel action for in_progress deployments', () => {
    const actions = getDeploymentActions('dep-uuid', 'in_progress', APP_UUID);
    expect(actions).toContainEqual({
      tool: 'deployment',
      args: { action: 'cancel', uuid: 'dep-uuid' },
      hint: 'Cancel',
    });
  });

  it('should return cancel action for queued deployments', () => {
    const actions = getDeploymentActions('dep-uuid', 'queued', APP_UUID);
    expect(actions).toContainEqual({
      tool: 'deployment',
      args: { action: 'cancel', uuid: 'dep-uuid' },
      hint: 'Cancel',
    });
  });

  it('should return app actions when appUuid provided', () => {
    const actions = getDeploymentActions('dep-uuid', 'finished', APP_UUID);
    expect(actions).toContainEqual({
      tool: 'get_application',
      args: { uuid: APP_UUID },
      hint: 'View app',
    });
    expect(actions).toContainEqual({
      tool: 'application_logs',
      args: { uuid: APP_UUID },
      hint: 'App logs',
    });
  });

  it('should not return cancel for finished deployments', () => {
    const actions = getDeploymentActions('dep-uuid', 'finished', APP_UUID);
    expect(actions.some((a) => a.hint === 'Cancel')).toBe(false);
  });

  it('should return empty actions when no appUuid and not in_progress', () => {
    const actions = getDeploymentActions('dep-uuid', 'finished', undefined);
    expect(actions).toEqual([]);
  });
});

describe('getPagination', () => {
  it('should return undefined when count is less than perPage and page is 1', () => {
    const result = getPagination('list_apps', 1, 50, 30);
    expect(result).toBeUndefined();
  });

  it('should return next when count equals or exceeds perPage', () => {
    const result = getPagination('list_apps', 1, 50, 50);
    expect(result).toEqual({
      next: { tool: 'list_apps', args: { page: 2, per_page: 50 } },
    });
  });

  it('should return both prev and next for middle pages', () => {
    const result = getPagination('list_apps', 2, 50, 50);
    expect(result).toEqual({
      prev: { tool: 'list_apps', args: { page: 1, per_page: 50 } },
      next: { tool: 'list_apps', args: { page: 3, per_page: 50 } },
    });
  });

  it('should return prev when page > 1 and count < perPage', () => {
    const result = getPagination('list_apps', 3, 50, 20);
    expect(result).toEqual({
      prev: { tool: 'list_apps', args: { page: 2, per_page: 50 } },
    });
  });

  it('should use default page and perPage when undefined', () => {
    const result = getPagination('list_apps', undefined, undefined, 100);
    expect(result).toEqual({
      next: { tool: 'list_apps', args: { page: 2, per_page: 50 } },
    });
  });

  it('should return undefined when count is undefined', () => {
    const result = getPagination('list_apps', 1, 50, undefined);
    expect(result).toBeUndefined();
  });
});
