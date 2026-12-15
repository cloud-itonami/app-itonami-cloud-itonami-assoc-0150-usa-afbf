import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishTransparencyDisclosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceCostReductionPct: {
      displayName: 'ComplianceCostReductionPct';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureCount: {
      displayName: 'DisclosureCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPubliclyAccessible: {
      displayName: 'IsPubliclyAccessible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationTimestamp: {
      displayName: 'PublicationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reportingPeriod: {
      displayName: 'ReportingPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Publishes a regulatory transparency record for a reporting period and marks it publicly accessible.
   */
  export interface Params {
    readonly complianceCostReductionPct?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPubliclyAccessible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly reportingPeriod: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a regulatory transparency record for a reporting period and marks it publicly accessible.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishTransparencyDisclosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishTransparencyDisclosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a regulatory transparency record for a reporting period and marks it publicly accessible.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [complianceCostReductionPct]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} disclosureCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPubliclyAccessible]
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} reportingPeriod
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishTransparencyDisclosure extends ActionDefinition<publishTransparencyDisclosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishTransparencyDisclosure';
    description: 'Publishes a regulatory transparency record for a reporting period and marks it publicly accessible.';
    displayName: 'Publish Transparency Disclosure';
    modifiedEntities: {
      RegulatoryTransparencyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: publishTransparencyDisclosure.ParamsDefinition;
    rid: 'ri.action.publish-transparency-disclosure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-transparency-disclosure';

    signatures: publishTransparencyDisclosure.Signatures;
  };
  apiName: 'publishTransparencyDisclosure';
  type: 'action';
  unsanitizedApiName: 'publish-transparency-disclosure';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishTransparencyDisclosure: publishTransparencyDisclosure = {
  apiName: 'publishTransparencyDisclosure',
  type: 'action',
  unsanitizedApiName: 'publish-transparency-disclosure',
  osdkMetadata: $osdkMetadata,
};
