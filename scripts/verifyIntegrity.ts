import { runDataIntegrityTest } from '../src/simulation/__tests__/simulationIntegrity.test';
import { runScenarioRunTest } from '../src/simulation/__tests__/scenarioRunIntegrity.test';
import { runParameterRegistryTest } from '../src/simulation/__tests__/parameterRegistryIntegrity.test';
import { runWorkerTest } from '../src/simulation/__tests__/workerIntegrity.test';
import { runMonteCarloTest } from '../src/simulation/__tests__/monteCarloIntegrity.test';
import { runSnapshotTest } from '../src/simulation/__tests__/snapshotIntegrity.test';
import { runUiIntegrityTest } from '../src/simulation/__tests__/uiIntegrity.test';

async function main() {
  console.log('=================================================================');
  console.log('LEADPILOT DASHBOARD-CRM: INTEGRITY & DOMAIN VERIFICATION');
  console.log('=================================================================\n');

  const test1 = await runDataIntegrityTest();
  console.log(test1.log.join('\n'));
  
  console.log('\n-----------------------------------------------------------------\n');

  const test2 = await runScenarioRunTest();
  console.log(test2.log.join('\n'));

  console.log('\n-----------------------------------------------------------------\n');

  const test3 = await runParameterRegistryTest();
  console.log(test3.log.join('\n'));

  console.log('\n-----------------------------------------------------------------\n');

  const test4 = await runWorkerTest();
  console.log(test4.log.join('\n'));

  console.log('\n-----------------------------------------------------------------\n');

  const test5 = await runMonteCarloTest();
  console.log(test5.log.join('\n'));

  console.log('\n-----------------------------------------------------------------\n');

  const test6 = await runSnapshotTest();
  console.log(test6.log.join('\n'));

  console.log('\n-----------------------------------------------------------------\n');

  const test7 = await runUiIntegrityTest();
  console.log(test7.log.join('\n'));

  if (
    !test1.success ||
    !test2.success ||
    !test3.success ||
    !test4.success ||
    !test5.success ||
    !test6.success ||
    !test7.success
  ) {
    console.error('\n❌ INTEGRITY VERIFICATION FAILED!');
    process.exit(1);
  } else {
    console.log('\n🎉 ALL INTEGRITY VERIFICATION SUITES (001, 002, 003, 004, 005, 006, 007) PASSED SUCCESSFULLY!');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
