
'use client';

import { useEffect, useState } from 'react';

export default function Scenario({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = useState('');
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    params.then(async p => {
      if (!active) return;
      setId(p.id);

      try {
        const r = await fetch('/api/scenarios/' + p.id);
        const d = await r.json();

        if (!r.ok) throw new Error(d.error || 'Could not load scenario.');

        if (active) setData(d);
      } catch (e) {
        if (active) setError(e instanceof Error ? e.message : 'Could not load scenario.');
      }
    });

    return () => { active = false; };
  }, [params]);

  if (error) {
    return <main className="shell">
      <section className="card">
        <h2>Unable to load scenario</h2>
        <p className="error">{error}</p>
        <a href="/">Back to CloudWise</a>
      </section>
    </main>;
  }

  if (!data) {
    return <main className="shell">
      <section className="card">Loading scenario...</section>
    </main>;
  }

  const w = data.result.workload;
  const r = data.result;
  const money = (n: number) => '₹' + n.toLocaleString('en-IN');

  return (
    <main className="shell">
      <header className="top">
        <a className="brand" href="/">CLOUD<span>WISE</span></a>
        <span className="tag">Shared scenario</span>
      </header>

      <section className="hero">
        <div>
          <h1>{data.name}</h1>
          <p>Cloud infrastructure analysis and workload report.</p>
        </div>
        <div className="pill">ABES CLOUD HACKATHON · PROBLEM 2</div>
      </section>

      <section className="card">
        <h2>01 / Workload details</h2>
        <div className="result-grid">
          <div className="metric"><small>EXPECTED USERS</small><strong>{w.users.toLocaleString('en-IN')}</strong></div>
          <div className="metric"><small>TRAFFIC TEMPLATE</small><strong>{w.template}</strong></div>
          <div className="metric"><small>STORAGE</small><strong>{w.storageGb} GB</strong></div>
          <div className="metric"><small>MONTHLY DATA OUT</small><strong>{w.dataOutGb} GB</strong></div>
          <div className="metric"><small>OS-LEVEL CONTROL</small><strong>{w.needsOsControl ? 'Required' : 'Not required'}</strong></div>
          <div className="metric"><small>CAMPUS-ONLY DATA</small><strong>{w.dataMustStayOnCampus ? 'Yes' : 'No'}</strong></div>
        </div>

        <h3>Hourly traffic (requests per second)</h3>
        <div className="table-wrap">
          <table>
            <thead><tr><th>HOUR</th><th>REQUESTS / SEC</th></tr></thead>
            <tbody>
              {w.traffic.map((v: number, i: number) => (
                <tr key={i}><td>{String(i).padStart(2, '0')}:00</td><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card section">
        <h2>02 / Recommendation</h2>
        <div className="result-grid">
          <div className="metric"><small>SERVICE MODEL</small><strong>{r.recommendation.serviceModel}</strong></div>
          <div className="metric"><small>DEPLOYMENT MODEL</small><strong>{r.recommendation.deploymentModel}</strong></div>
          <div className="metric"><small>IAAS INSTANCE SIZE</small><strong>{r.pricing.instanceSize}</strong></div>
        </div>
        {r.recommendation.reasons.map((reason: string, i: number) => (
          <p className="reason" key={i}>• {reason}</p>
        ))}
      </section>

      <section className="card section">
        <h2>03 / Monthly cost comparison</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th>OPTION</th><th>COMPUTE / BASE</th><th>STORAGE</th><th>DATA OUT</th><th>TOTAL</th></tr></thead>
            <tbody>
              {r.pricing.options.map((o: any) => (
                <tr key={o.model}>
                  <td>{o.model}</td>
                  <td>{money(o.compute)}</td>
                  <td>{money(o.storage)}</td>
                  <td>{money(o.transfer)}</td>
                  <td><b>{money(o.total)}</b></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted">Costs use the fictional ABES rate card and a 30-day month.</p>
      </section>

      <section className="card section">
        <h2>04 / Elasticity simulator</h2>
        <div className="result-grid">
          <div className="metric"><small>OVER-PROVISIONING WASTE</small><strong>{r.simulator.wastePercent}%</strong></div>
          <div className="metric"><small>MONTHLY COMPUTE SAVINGS</small><strong>{money(r.simulator.moneySavedVsFixed)}</strong></div>
          <div className="metric"><small>SLA BREACH HOURS</small><strong>{r.simulator.slaBreachHours.length}</strong></div>
        </div>

        <div className="table-wrap">
          <table>
            <thead><tr><th>HOUR</th><th>REQUESTS / SEC</th><th>NEEDED</th><th>FIXED</th><th>AVAILABLE</th><th>STATUS</th></tr></thead>
            <tbody>
              {r.simulator.hours.map((h: any) => {
                const breach = h.requests > h.serving * r.pricing.instanceCapacity * 0.7;
                return (
                  <tr key={h.hour}>
                    <td>{String(h.hour).padStart(2, '0')}:00</td>
                    <td>{h.requests}</td>
                    <td>{h.needed}</td>
                    <td>{h.fixed}</td>
                    <td>{h.serving}</td>
                    <td className={breach ? 'error' : 'recommended'}>{breach ? 'SLA BREACH' : 'OK'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="reason">Scale-up delay: New instances become available in the following hour.</p>
      </section>

      <section className="card section">
        <p className="muted">Scenario ID: {id}</p>
        <a href="/">← Open CloudWise</a>
      </section>

      <footer className="footer">CLOUDWISE · ABES ENGINEERING COLLEGE · FICTIONAL RATE CARD</footer>
    </main>
  );
}
