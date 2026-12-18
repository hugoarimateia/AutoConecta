import assert from 'node:assert/strict';
import {
  SAFE_ROLLBACK_FLOOR_CREATED_ON,
  SAFE_ROLLBACK_FLOOR_VERSION_ID,
  validateRollbackTargetSafety,
} from './lib/release-utils.mjs';

const sampleDeployments = [
  {
    versionId: '944db426-d06e-484a-931d-3ba19a908baf',
    createdOn: '2026-12-17T23:17:07.160565Z',
  },
  {
    versionId: SAFE_ROLLBACK_FLOOR_VERSION_ID,
    createdOn: SAFE_ROLLBACK_FLOOR_CREATED_ON,
  },
  {
    versionId: '6bbd799f-e324-4356-a9ba-fbc475c1f402',
    createdOn: '2026-12-17T23:04:14.972169Z',
  },
];

const sampleHistory = [
  {
    versionId: SAFE_ROLLBACK_FLOOR_VERSION_ID,
    timestamp: SAFE_ROLLBACK_FLOOR_CREATED_ON,
  },
];

function run() {
  let passed = 0;

  // 1. Pre-rotation version must be blocked chronologically
  const preRotation = validateRollbackTargetSafety({
    targetVersionId: '6bbd799f-e324-4356-a9ba-fbc475c1f402',
    deployments: sampleDeployments,
    history: sampleHistory,
  });
  assert.equal(preRotation.safe, false);
  assert.equal(preRotation.reason, 'predates_secret_rotation');
  passed += 1;
  console.log('[OK 1/6] Versão pré-rotação 6bbd799f... bloqueada cronologicamente.');

  // 2. Exact floor version must be allowed
  const exactFloor = validateRollbackTargetSafety({
    targetVersionId: SAFE_ROLLBACK_FLOOR_VERSION_ID,
    deployments: sampleDeployments,
    history: sampleHistory,
  });
  assert.equal(exactFloor.safe, true);
  assert.equal(exactFloor.reason, 'target_is_safe_floor');
  passed += 1;
  console.log('[OK 2/6] Piso seguro fd84e065... permitido.');

  // 3. Post-rotation version must be allowed
  const postRotation = validateRollbackTargetSafety({
    targetVersionId: '944db426-d06e-484a-931d-3ba19a908baf',
    deployments: sampleDeployments,
    history: sampleHistory,
  });
  assert.equal(postRotation.safe, true);
  assert.equal(postRotation.reason, 'post_rotation_verified');
  passed += 1;
  console.log('[OK 3/6] Versão pós-rotação 944db426... permitida.');

  // 4. Lexicographically-larger UUID with pre-rotation timestamp MUST still be blocked
  const lexicoTrapOld = validateRollbackTargetSafety({
    targetVersionId: 'ffffffff-ffff-4fff-8fff-ffffffffffff',
    deployments: [
      ...sampleDeployments,
      {
        versionId: 'ffffffff-ffff-4fff-8fff-ffffffffffff',
        createdOn: '2026-12-17T22:59:00.000000Z',
      },
    ],
    history: sampleHistory,
  });
  assert.equal(lexicoTrapOld.safe, false);
  assert.equal(lexicoTrapOld.reason, 'predates_secret_rotation');
  passed += 1;
  console.log('[OK 4/6] UUID lexicograficamente maior (ffffffff...) porém anterior no tempo foi bloqueado.');

  // 5. Lexicographically-smaller UUID with post-rotation timestamp MUST be allowed
  const lexicoTrapNew = validateRollbackTargetSafety({
    targetVersionId: '00000000-0000-4000-8000-000000000001',
    deployments: [
      {
        versionId: '00000000-0000-4000-8000-000000000001',
        createdOn: '2026-12-17T23:25:00.000000Z',
      },
      ...sampleDeployments,
    ],
    history: sampleHistory,
  });
  assert.equal(lexicoTrapNew.safe, true);
  assert.equal(lexicoTrapNew.reason, 'post_rotation_verified');
  passed += 1;
  console.log('[OK 5/6] UUID lexicograficamente menor (00000000...) porém posterior no tempo foi permitido.');

  // 6. Unknown UUID not present in deployments or history MUST fail closed
  const unknownTarget = validateRollbackTargetSafety({
    targetVersionId: '11111111-1111-4111-8111-111111111111',
    deployments: sampleDeployments,
    history: sampleHistory,
  });
  assert.equal(unknownTarget.safe, false);
  assert.equal(unknownTarget.reason, 'unknown_chronology');
  passed += 1;
  console.log('[OK 6/6] UUID de cronologia desconhecida falhou fechado (unknown_chronology).');

  console.log(`\n[ROLLBACK-GUARD:OK] ${passed}/6 cenários determinísticos aprovados.\n`);
}

run();
