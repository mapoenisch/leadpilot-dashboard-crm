import { dataSourceRegistry } from './dataSourceRegistry';
import { simulatedCrmSource } from './sources/simulatedCrmSource';
import { makeBaselineFileSource, listBaselineFileVersions } from './sources/baselineFileSource';

dataSourceRegistry.register(simulatedCrmSource);
for (const v of listBaselineFileVersions()) {
  dataSourceRegistry.register(makeBaselineFileSource(v));
}

export { dataSourceRegistry };
export { simulatedCrmSource } from './sources/simulatedCrmSource';
export { makeBaselineFileSource, listBaselineFileVersions } from './sources/baselineFileSource';
