import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCxoSeat {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aiMode: {
      displayName: 'AiMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    autonomousDecisionClass: {
      displayName: 'AutonomousDecisionClass';
      multiplicity: false;
      nullable: true;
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
    escalationTarget: {
      displayName: 'EscalationTarget';
      multiplicity: false;
      nullable: true;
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    roleTitle: {
      displayName: 'RoleTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seatOccupied: {
      displayName: 'SeatOccupied';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Create or update a CXO role entry in the public plaintext registry.
   */
  export interface Params {
    readonly aiMode: ActionParam.PrimitiveType<'string'>;

    readonly autonomousDecisionClass?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationTarget?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly roleTitle: ActionParam.PrimitiveType<'string'>;

    readonly seatOccupied: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a CXO role entry in the public plaintext registry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCxoSeat.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCxoSeat.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a CXO role entry in the public plaintext registry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aiMode
 * @param {ActionParam.PrimitiveType<"string">} [autonomousDecisionClass]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [escalationTarget]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} roleTitle
 * @param {ActionParam.PrimitiveType<"boolean">} seatOccupied
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCxoSeat extends ActionDefinition<registerCxoSeat.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCxoSeat';
    description: 'Create or update a CXO role entry in the public plaintext registry.';
    displayName: 'Register CXO Seat';
    modifiedEntities: {
      CxoRole: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCxoSeat.ParamsDefinition;
    rid: 'ri.action.register-cxo-seat';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-cxo-seat';

    signatures: registerCxoSeat.Signatures;
  };
  apiName: 'registerCxoSeat';
  type: 'action';
  unsanitizedApiName: 'register-cxo-seat';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCxoSeat: registerCxoSeat = {
  apiName: 'registerCxoSeat',
  type: 'action',
  unsanitizedApiName: 'register-cxo-seat',
  osdkMetadata: $osdkMetadata,
};
