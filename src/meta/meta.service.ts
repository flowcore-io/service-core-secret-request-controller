import { Injectable } from "@nestjs/common";
import { InjectLogger, LoggerService } from "@flowcore/microservice";
import { SyncInput } from "../interfaces/sync-input.interface";
import { Secret } from "kubernetes-types/core/v1";
import _ from "lodash";

@Injectable()
export class MetaService {
  constructor(
    @InjectLogger(MetaService.name)
    private readonly logger: LoggerService, // private readonly options: ModuleOptions<MetaModuleOptions>,
  ) {}

  async createSecret(input: SyncInput): Promise<{
    status: "Ready" | "NotReady";
    /** True when the destination secret already holds the desired data. */
    inSync: boolean;
    secret: Secret;
  }> {
    let status: "Ready" | "NotReady" = "Ready";

    const relatedSecret =
      input.related!["Secret.v1"][
        `${input.parent.spec.sourceSecret.namespace}/${input.parent.spec.sourceSecret.name}`
      ];

    const existingSecret: Secret | undefined =
      input.children["Secret.v1"][
        `${input.parent.spec.destinationSecret.namespace}/${input.parent.spec.destinationSecret.name}`
      ];

    if (!relatedSecret || !relatedSecret.data) {
      this.logger.error(`Related secret not found`, { ...input });
      throw new Error("Related secret not found");
    }

    const { data, missingKeys } = this.selectData(
      relatedSecret.data,
      input.parent.spec.keys,
    );

    if (!existingSecret) {
      status = "NotReady";
    }

    const inSync = _.isEqual(existingSecret?.data, data);

    if (inSync) {
      status = "Ready";
    }

    if (missingKeys.length > 0) {
      // Key names only. Never log the secret data.
      this.logger.warn(`Requested keys not found in source secret`, {
        secretRequest: input.parent.metadata.name,
        sourceSecret: input.parent.spec.sourceSecret,
        missingKeys,
      });
      status = "NotReady";
    }

    return {
      status: status,
      inSync,
      secret: {
        apiVersion: "v1",
        kind: "Secret",
        metadata: {
          name: input.parent.spec.destinationSecret.name,
          namespace: input.parent.spec.destinationSecret.namespace,
        },
        type: relatedSecret.type,
        data,
      },
    };
  }

  /**
   * Applies the optional `spec.keys` filter. Without a filter the full data
   * map is returned, which is the original behavior.
   */
  private selectData(
    sourceData: { [name: string]: string },
    keys?: string[],
  ): { data: { [name: string]: string }; missingKeys: string[] } {
    if (!keys || keys.length === 0) {
      return { data: sourceData, missingKeys: [] };
    }

    const data: { [name: string]: string } = {};
    const missingKeys: string[] = [];

    for (const key of new Set(keys)) {
      if (Object.prototype.hasOwnProperty.call(sourceData, key)) {
        data[key] = sourceData[key];
      } else {
        missingKeys.push(key);
      }
    }

    return { data, missingKeys };
  }
}
