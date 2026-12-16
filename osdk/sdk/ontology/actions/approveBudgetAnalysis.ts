import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveBudgetAnalysis {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    analysisDate: {
      displayName: 'AnalysisDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    approved: {
      displayName: 'Approved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    gpuCostJpy: {
      displayName: 'GpuCostJpy';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    llmCostJpy: {
      displayName: 'LlmCostJpy';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalBudgetJpy: {
      displayName: 'TotalBudgetJpy';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Marks a budget analysis as approved for downstream decision consumption.
   */
  export interface Params {
    readonly analysisDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly approved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gpuCostJpy: ActionParam.PrimitiveType<'double'>;

    readonly llmCostJpy?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalBudgetJpy: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a budget analysis as approved for downstream decision consumption.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveBudgetAnalysis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveBudgetAnalysis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a budget analysis as approved for downstream decision consumption.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} analysisDate
 * @param {ActionParam.PrimitiveType<"boolean">} [approved]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} gpuCostJpy
 * @param {ActionParam.PrimitiveType<"double">} [llmCostJpy]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} totalBudgetJpy
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveBudgetAnalysis extends ActionDefinition<approveBudgetAnalysis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveBudgetAnalysis';
    description: 'Marks a budget analysis as approved for downstream decision consumption.';
    displayName: 'Approve Budget Analysis';
    modifiedEntities: {
      BudgetAnalysis: {
        created: true;
        modified: false;
      };
    };
    parameters: approveBudgetAnalysis.ParamsDefinition;
    rid: 'ri.action.approve-budget-analysis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-budget-analysis';

    signatures: approveBudgetAnalysis.Signatures;
  };
  apiName: 'approveBudgetAnalysis';
  type: 'action';
  unsanitizedApiName: 'approve-budget-analysis';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveBudgetAnalysis: approveBudgetAnalysis = {
  apiName: 'approveBudgetAnalysis',
  type: 'action',
  unsanitizedApiName: 'approve-budget-analysis',
  osdkMetadata: $osdkMetadata,
};
