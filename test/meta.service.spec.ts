import { MetaService } from "../src/meta/meta.service";
import { SyncInput } from "../src/interfaces/sync-input.interface";
import { Secret } from "kubernetes-types/core/v1";

const b64 = (value: string) => Buffer.from(value, "utf8").toString("base64");

const SOURCE = { name: "source-secret", namespace: "source" };
const DESTINATION = { name: "destination-secret", namespace: "destination" };

const sourceData = {
  first: b64("one"),
  second: b64("two"),
  third: b64("three"),
};

const buildInput = (options: {
  keys?: string[];
  existingData?: { [name: string]: string };
  type?: string;
}): SyncInput => {
  const children: { [name: string]: Secret } = {};

  if (options.existingData) {
    children[`${DESTINATION.namespace}/${DESTINATION.name}`] = {
      apiVersion: "v1",
      kind: "Secret",
      metadata: DESTINATION,
      data: options.existingData,
    };
  }

  return {
    parent: {
      apiVersion: "flowcore.io/v1",
      kind: "SecretRequest",
      metadata: { name: "request" },
      spec: {
        sourceSecret: SOURCE,
        destinationSecret: DESTINATION,
        ...(options.keys && { keys: options.keys }),
      },
    },
    children: { "Secret.v1": children },
    related: {
      "Secret.v1": {
        [`${SOURCE.namespace}/${SOURCE.name}`]: {
          apiVersion: "v1",
          kind: "Secret",
          metadata: SOURCE,
          type: options.type ?? "Opaque",
          data: sourceData,
        },
      },
    },
  };
};

describe("MetaService", () => {
  const logger = { warn: jest.fn(), error: jest.fn(), info: jest.fn() };
  const service = new MetaService(logger as never);

  beforeEach(() => jest.clearAllMocks());

  it("copies every key when the request has no keys filter", async () => {
    const result = await service.createSecret(buildInput({}));

    expect(result.secret.data).toEqual(sourceData);
    expect(result.secret.type).toBe("Opaque");
    expect(result.secret.metadata).toEqual(DESTINATION);
    expect(result.status).toBe("NotReady");
  });

  it("copies only the requested keys", async () => {
    const result = await service.createSecret(buildInput({ keys: ["second"] }));

    expect(result.secret.data).toEqual({ second: sourceData.second });
    expect(logger.warn).not.toHaveBeenCalled();
  });

  it("reports Ready when the destination already holds the requested keys", async () => {
    const result = await service.createSecret(
      buildInput({
        keys: ["first", "third"],
        existingData: { first: sourceData.first, third: sourceData.third },
      }),
    );

    expect(result.status).toBe("Ready");
    expect(result.secret.data).toEqual({
      first: sourceData.first,
      third: sourceData.third,
    });
  });

  it("removes keys from the destination that the request does not list", async () => {
    const result = await service.createSecret(
      buildInput({ keys: ["first"], existingData: sourceData }),
    );

    expect(result.secret.data).toEqual({ first: sourceData.first });
  });

  it("reports NotReady and names the key when the source lacks a requested key", async () => {
    const result = await service.createSecret(
      buildInput({
        keys: ["first", "absent"],
        existingData: { first: sourceData.first },
      }),
    );

    expect(result.status).toBe("NotReady");
    expect(result.secret.data).toEqual({ first: sourceData.first });
    expect(logger.warn).toHaveBeenCalledTimes(1);

    const logged = JSON.stringify(logger.warn.mock.calls[0]);
    expect(logged).toContain("absent");
    expect(logged).not.toContain(sourceData.first);
    expect(logged).not.toContain(sourceData.second);
  });

  it("does not match keys from the object prototype", async () => {
    const result = await service.createSecret(
      buildInput({ keys: ["constructor", "first"] }),
    );

    expect(result.secret.data).toEqual({ first: sourceData.first });
    expect(result.status).toBe("NotReady");
  });
});
