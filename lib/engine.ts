import { CONFIG, TRAFFIC_TEMPLATES } from './config';
export type Workload = { name: string; users: number; traffic: number[]; template?: string; storageGb: number; dataOutGb: number; needsOsControl: boolean; dataMustStayOnCampus: boolean };
const ceil = (n: number) => Math.ceil(n);
const money = (n: number) => Math.round(n * 100) / 100;
export function normaliseWorkload(input: Partial<Workload>): Workload {
  const template = input.template || 'college ERP';
  const traffic = Array.isArray(input.traffic) && input.traffic.length === 24 ? input.traffic : (TRAFFIC_TEMPLATES[template] || TRAFFIC_TEMPLATES['college ERP']);
  return { name: String(input.name || 'My workload').slice(0,80), users: Math.max(1, Math.floor(Number(input.users) || 1)), traffic: traffic.map(v => Math.max(0, Number(v) || 0)), template, storageGb: Math.max(0, Number(input.storageGb) || 0), dataOutGb: Math.max(0, Number(input.dataOutGb) || 0), needsOsControl: Boolean(input.needsOsControl), dataMustStayOnCampus: Boolean(input.dataMustStayOnCampus) };
}
export function estimate(raw: Partial<Workload>) {
  const w = normaliseWorkload(raw);
  const peak = Math.max(...w.traffic);
  const utilisation = CONFIG.targetUtilisation;
  const size = peak <= CONFIG.capacity.small * utilisation ? 'small' : peak <= CONFIG.capacity.medium * utilisation ? 'medium' : 'large';
  const capacity = CONFIG.capacity[size];
  const required = w.traffic.map(r => Math.max(CONFIG.minimumInstances, ceil(r / (capacity * utilisation))));
  const peakInstances = Math.max(...required);
  const fixedInstances = peakInstances;
  const elasticCompute = required.reduce((sum, n) => sum + n * CONFIG.prices[size], 0) * (CONFIG.hoursPerMonth / 24);
  const reservedCompute = peakInstances * CONFIG.prices[size] * CONFIG.hoursPerMonth * (1-CONFIG.prices.reservedDiscount);
  const paasInstances = w.traffic.map(r => Math.max(1, ceil(r/(CONFIG.capacity.paas*utilisation))));
  const paasCompute = paasInstances.reduce((s,n)=>s+n*CONFIG.prices.paas,0) * (CONFIG.hoursPerMonth / 24);
  const storage = w.storageGb * CONFIG.prices.storagePerGb;
  const transfer = w.dataOutGb * CONFIG.prices.transferPerGb;
  const onDemandTotal = elasticCompute + storage + transfer;
  const reservedTotal = reservedCompute + storage + transfer;
  const paasTotal = paasCompute + storage + transfer;
  const saasTotal = w.users * CONFIG.prices.saasPerUser + storage + transfer;
  const onPremCompute = CONFIG.prices.onPremiseCapital/CONFIG.prices.onPremiseLifeMonths + CONFIG.prices.onPremiseMonthlyUpkeep;
  const onPremTotal = onPremCompute + storage + transfer;
  // A newly required instance becomes available in the next hour. Existing instances can serve the current hour.
  const servingInstances = required.map((needed, hour) => hour === 0 ? CONFIG.minimumInstances : (needed > required[hour-1] ? Math.max(CONFIG.minimumInstances, required[hour-1]) : needed));
  const breaches = w.traffic.map((r,h) => ({hour:h,requests:r,availableCapacity:servingInstances[h]*capacity*utilisation})).filter(x=>x.requests>x.availableCapacity);
  const wastedInstanceHours = required.reduce((s,n)=>s+(fixedInstances-n),0);
  const totalFixedInstanceHours = fixedInstances*24;
  const wastePercent = totalFixedInstanceHours ? money(wastedInstanceHours/totalFixedInstanceHours*100) : 0;
  const recommendation = w.needsOsControl ? 'IaaS' : (w.users >= 500 ? 'SaaS' : 'PaaS');
  const deployment = w.dataMustStayOnCampus ? (w.users > 300 ? 'Hybrid' : 'Private') : 'Public';
  const reasons = [w.needsOsControl ? 'OS-level control is required, so IaaS provides control over the virtual machine.' : w.users >= 500 ? 'A large user base and no OS-level control requirement make a managed SaaS option suitable.' : 'No OS-level control is needed, so managed PaaS reduces infrastructure administration.', w.dataMustStayOnCampus ? (w.users > 300 ? 'Campus data residency plus a larger user base points to a hybrid deployment.' : 'The data must stay on campus, so a private deployment is recommended.') : 'There is no campus-only data requirement, so public cloud is the simplest deployment model.'];
  const options = [
    {model:'On-demand IaaS',compute:money(elasticCompute),storage:money(storage),transfer:money(transfer),total:money(onDemandTotal)},
    {model:'Reserved IaaS',compute:money(reservedCompute),storage:money(storage),transfer:money(transfer),total:money(reservedTotal)},
    {model:'PaaS',compute:money(paasCompute),storage:money(storage),transfer:money(transfer),total:money(paasTotal)},
    {model:'SaaS',compute:money(w.users*CONFIG.prices.saasPerUser),storage:money(storage),transfer:money(transfer),total:money(saasTotal)},
    {model:'On-premise',compute:money(onPremCompute),storage:money(storage),transfer:money(transfer),total:money(onPremTotal)}
  ];
  return { workload:w, recommendation:{serviceModel:recommendation,deploymentModel:deployment,reasons}, pricing:{instanceSize:size,instanceCapacity:capacity,options}, simulator:{hours:required.map((needed,h)=>({hour:h,needed,fixed:fixedInstances,serving:servingInstances[h],requests:w.traffic[h]})),wastePercent, fixedInstanceHours:totalFixedInstanceHours, elasticInstanceHours:required.reduce((a,b)=>a+b,0), moneySavedVsFixed:money((fixedInstances*24-required.reduce((a,b)=>a+b,0))*CONFIG.prices[size]*(CONFIG.hoursPerMonth/24)), slaBreachHours:breaches.map(b=>b.hour), breaches} };
}
