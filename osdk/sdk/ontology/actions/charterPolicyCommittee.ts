import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace charterPolicyCommittee {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    charteredDate: {
      displayName: 'CharteredDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    committeeName: {
      displayName: 'CommitteeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isChartered: {
      displayName: 'IsChartered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    quorumThreshold: {
      displayName: 'QuorumThreshold';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    seatCount: {
      displayName: 'SeatCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Issues a new charter for a policy committee, setting seat count and quorum threshold.
   */
  export interface Params {
    readonly charteredDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly committeeName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isChartered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly quorumThreshold?: ActionParam.PrimitiveType<'double'> | null;

    readonly seatCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a new charter for a policy committee, setting seat count and quorum threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: charterPolicyCommittee.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<charterPolicyCommittee.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a new charter for a policy committee, setting seat count and quorum threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} charteredDate
 * @param {ActionParam.PrimitiveType<"string">} committeeName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isChartered]
 * @param {ActionParam.PrimitiveType<"double">} [quorumThreshold]
 * @param {ActionParam.PrimitiveType<"integer">} seatCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface charterPolicyCommittee extends ActionDefinition<charterPolicyCommittee.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'charterPolicyCommittee';
    description: 'Issues a new charter for a policy committee, setting seat count and quorum threshold.';
    displayName: 'Charter Policy Committee';
    modifiedEntities: {
      PolicyCommittee: {
        created: true;
        modified: false;
      };
    };
    parameters: charterPolicyCommittee.ParamsDefinition;
    rid: 'ri.action.charter-policy-committee';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'charter-policy-committee';

    signatures: charterPolicyCommittee.Signatures;
  };
  apiName: 'charterPolicyCommittee';
  type: 'action';
  unsanitizedApiName: 'charter-policy-committee';
  osdkMetadata: typeof $osdkMetadata;
}

export const charterPolicyCommittee: charterPolicyCommittee = {
  apiName: 'charterPolicyCommittee',
  type: 'action',
  unsanitizedApiName: 'charter-policy-committee',
  osdkMetadata: $osdkMetadata,
};
