import { MetaController } from "../src/meta/meta.controller";
import { MetaService } from "../src/meta/meta.service";
import { SyncInput } from "../src/interfaces/sync-input.interface";

const b64 = (value: string) => Buffer.from(value, "utf8").toString("base64");

const SOURCE = { name: "source-secret", namespace: "source" };
const DESTINATION = { name: "destination-secret", namespace: "destination" };

const buildInput = (options: {
  keys: string[];
  existingData?: { [name: string]: string };
  lastSynced?: string;
}): SyncInput => ({
  parent: {
    apiVersion: "flowcore.io/v1",
    kind: "SecretRequest",
    metadata: { name: "request" },
    spec: {
      sourceSecret: SOURCE,
      destinationSecret: DESTINATION,
      keys: options.keys,
    },
    ...(options.lastSynced && {
      status: { lastSynced: options.lastSynced, resource: "NotReady" },
    }),
  },
  children: {
    "Secret.v1": options.existingData
      ? {
          [`${DESTINATION.namespace}/${DESTINATION.name}`]: {
            apiVersion: "v1",
            kind: "Secret",
            metadata: DESTINATION,
            data: options.existingData,
          },
        }
      : {},
  },
  related: {
    "Secret.v1": {
      [`${SOURCE.namespace}/${SOURCE.name}`]: {
        apiVersion: "v1",
        kind: "Secret",
        metadata: SOURCE,
        type: "Opaque",
        data: { first: b64("one") },
      },
    },
  },
});

type SyncResult = {
  status: { lastSynced: string; resource: string };
  children: unknown[];
  resyncAfterSeconds?: number;
};

describe("MetaController sync", () => {
  const logger = { warn: jest.fn(), error: jest.fn(), info: jest.fn() };
  const controller = new MetaController(
    logger as never,
    new MetaService(logger as never),
  );

  it("keeps the status stable while a request stays NotReady for an absent key", async () => {
    const previous = "2026-01-01T00:00:00.000Z";

    const result = (await controller.sync(
      buildInput({
        keys: ["first", "absent"],
        existingData: { first: b64("one") },
        lastSynced: previous,
      }),
    )) as SyncResult;

    expect(result.status).toEqual({
      lastSynced: previous,
      resource: "NotReady",
    });
    expect(result.resyncAfterSeconds).toBe(10);
    expect(result.children).toHaveLength(1);
  });

  it("stamps a new time when the destination secret must change", async () => {
    const previous = "2026-01-01T00:00:00.000Z";

    const result = (await controller.sync(
      buildInput({ keys: ["first", "absent"], lastSynced: previous }),
    )) as SyncResult;

    expect(result.status.resource).toBe("NotReady");
    expect(result.status.lastSynced).not.toBe(previous);
  });
});
