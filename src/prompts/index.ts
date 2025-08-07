import { comparativeTestimonies } from './strategic-litigation/comparative-testimonies';
import { evidenceAllegationsMap } from './strategic-litigation/evidence-allegations-map';
import { controversialPointsMap } from './strategic-litigation/controversial-points-map';
import { legalTimelineDynamic } from './strategic-litigation/legal-timeline-dynamic';
import { judicialDecisionAnalysis } from './strategic-litigation/judicial-decision-analysis';
import { processRiskMatrixSimple } from './strategic-litigation/process-risk-matrix-simple';
import { visualArgumentLine } from './strategic-litigation/visual-argument-line';
import { appealOptionsFlowchart } from './strategic-litigation/appeal-options-flowchart';

import { contractQuickSheet } from './contractual-business/contract-quick-sheet';
import { contractVersionDiff } from './contractual-business/contract-version-diff';
import { contractualObligationsFlow } from './contractual-business/contractual-obligations-flow';
import { corporateStructureChart } from './contractual-business/corporate-structure-chart';
import { essentialClausesChecklist } from './contractual-business/essential-clauses-checklist';

import { successionFamilyTree } from './family-succession/succession-family-tree';
import { assetDivisionDiagram } from './family-succession/asset-division-diagram';
import { alimonyCalculationVisual } from './family-succession/alimony-calculation-visual';
import { familyProcessTimeline } from './family-succession/family-process-timeline';

import { processStatusReport } from './client-management/process-status-report';
import { costsFeesBreakdown } from './client-management/costs-fees-breakdown';
import { settlementSimulator } from './client-management/settlement-simulator';
import { initialFactsMindmap } from './client-management/initial-facts-mindmap';

const masterPrompts = {
  'comparative-testimonies': comparativeTestimonies,
  'evidence-allegations-map': evidenceAllegationsMap,
  'controversial-points-map': controversialPointsMap,
  'legal-timeline-dynamic': legalTimelineDynamic,
  'judicial-decision-analysis': judicialDecisionAnalysis,
  'process-risk-matrix-simple': processRiskMatrixSimple,
  'visual-argument-line': visualArgumentLine,
  'appeal-options-flowchart': appealOptionsFlowchart,
  'contract-quick-sheet': contractQuickSheet,
  'contract-version-diff': contractVersionDiff,
  'contractual-obligations-flow': contractualObligationsFlow,
  'corporate-structure-chart': corporateStructureChart,
  'essential-clauses-checklist': essentialClausesChecklist,
  'succession-family-tree': successionFamilyTree,
  'asset-division-diagram': assetDivisionDiagram,
  'alimony-calculation-visual': alimonyCalculationVisual,
  'family-process-timeline': familyProcessTimeline,
  'process-status-report': processStatusReport,
  'costs-fees-breakdown': costsFeesBreakdown,
  'settlement-simulator': settlementSimulator,
  'initial-facts-mindmap': initialFactsMindmap,
};

export default masterPrompts;
