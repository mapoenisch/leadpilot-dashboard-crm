import { runDataIntegrityTest } from '../src/simulation/__tests__/simulationIntegrity.test';
import { runScenarioRunTest } from '../src/simulation/__tests__/scenarioRunIntegrity.test';
import { runParameterRegistryTest } from '../src/simulation/__tests__/parameterRegistryIntegrity.test';
import { runWorkerTest } from '../src/simulation/__tests__/workerIntegrity.test';
import { runMonteCarloTest } from '../src/simulation/__tests__/monteCarloIntegrity.test';
import { runSnapshotTest } from '../src/simulation/__tests__/snapshotIntegrity.test';
import { runUiIntegrityTest } from '../src/simulation/__tests__/uiIntegrity.test';
import { runTimeSeriesAggregationTest } from '../src/simulation/__tests__/timeSeriesAggregationIntegrity.test';
import { runSalesQueueIntegrityTest } from '../src/simulation/__tests__/salesQueueIntegrity.test';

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

  console.log('\n-----------------------------------------------------------------\n');

  const test8 = await runTimeSeriesAggregationTest();
  console.log(test8.log.join('\n'));

  console.log('\n-----------------------------------------------------------------\n');

  const test9 = await runSalesQueueIntegrityTest();
  console.log(test9.log.join('\n'));

  console.log('\n-----------------------------------------------------------------\n');

  const suites = [
    { name: 'Suite 001', res: test1 },
    { name: 'Suite 002', res: test2 },
    { name: 'Suite 003', res: test3 },
    { name: 'Suite 004', res: test4 },
    { name: 'Suite 005', res: test5 },
    { name: 'Suite 006', res: test6 },
    { name: 'Suite 007', res: test7 },
    { name: 'Suite 008', res: test8 },
    { name: 'Suite 009', res: test9 },
  ];

  for (const s of suites) {
    if (!s.res.success) {
      console.error(`❌ ${s.name} HAS FAILURES:`);
      const fails = s.res.log.filter((l) => l.includes('❌'));
      console.error(fails.join('\n'));
    }
  }

  console.log('SUITES SUCCESS STATUS:', [
    test1.success,
    test2.success,
    test3.success,
    test4.success,
    test5.success,
    test6.success,
    test7.success,
    test8.success,
    test9.success,
  ]);

  if (
    !test1.success ||
    !test2.success ||
    !test3.success ||
    !test4.success ||
    !test5.success ||
    !test6.success ||
    !test7.success ||
    !test8.success ||
    !test9.success
  ) {
    console.error('\n❌ INTEGRITY VERIFICATION FAILED!');
    process.exit(1);
  } else {
    console.log('\n🎉 ALL INTEGRITY VERIFICATION SUITES (001, 002, 003, 004, 005, 006, 007, 008, 009) PASSED SUCCESSFULLY!');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
