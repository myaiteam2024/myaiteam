"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { WORKFLOW_OPTIONS, estimateContactHref } from "@/lib/site";

export function HoursCalculator({
  initialWorkflow = WORKFLOW_OPTIONS[0],
  sector,
}: {
  initialWorkflow?: (typeof WORKFLOW_OPTIONS)[number];
  sector?: string;
}) {
  const [workflow, setWorkflow] = useState<(typeof WORKFLOW_OPTIONS)[number]>(
    initialWorkflow,
  );
  const [people, setPeople] = useState(3);
  const [hours, setHours] = useState(6);

  const result = useMemo(() => {
    const weekly = people * hours;
    const annual = weekly * 50;
    const days = Math.round(annual / 7.6);
    return { weekly, annual, days };
  }, [people, hours]);

  return (
    <section id="calculator" className="py-16" aria-labelledby="calculator-heading">
      <div className="container-site">
        <p className="kicker">Hours back</p>
        <h2 id="calculator-heading" className="display mt-3 max-w-3xl text-4xl sm:text-5xl">
          Estimate the admin hours <em>your team could reclaim.</em>
        </h2>
        <p className="mt-4 max-w-2xl text-body">
          A plain calculation from your inputs. No invented savings rate.
        </p>

        <div className="mt-8 grid border border-line bg-white lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-6 sm:p-8">
            <p className="text-sm font-semibold text-ink">Workflow</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {WORKFLOW_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`border px-3.5 py-2 text-sm font-semibold ${
                    workflow === option
                      ? "border-jet bg-jet text-white"
                      : "border-line bg-white text-body hover:border-ink"
                  }`}
                  onClick={() => setWorkflow(option)}
                >
                  {option}
                </button>
              ))}
            </div>

            <label className="mt-8 block text-sm font-semibold text-ink" htmlFor="people">
              Team members doing it: {people}
            </label>
            <input
              id="people"
              type="range"
              min={1}
              max={15}
              value={people}
              onChange={(event) => setPeople(Number(event.target.value))}
              className="mt-3 w-full"
            />

            <label className="mt-6 block text-sm font-semibold text-ink" htmlFor="hours">
              Hours per person per week: {hours}
            </label>
            <input
              id="hours"
              type="range"
              min={1}
              max={20}
              value={hours}
              onChange={(event) => setHours(Number(event.target.value))}
              className="mt-3 w-full"
            />
          </div>

          <div className="bg-jet p-6 text-white sm:p-8">
            <p className="kicker text-cyan-soft">Live estimate</p>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-sm text-white/70">Weekly team hours on this task</dt>
                <dd className="display mt-1 text-4xl text-cyan-bright">{result.weekly}</dd>
              </div>
              <div>
                <dt className="text-sm text-white/70">Annual hours</dt>
                <dd className="display mt-1 text-4xl text-white">{result.annual}</dd>
              </div>
              <div>
                <dt className="text-sm text-white/70">Equivalent full working days a year</dt>
                <dd className="display mt-1 text-4xl text-white">{result.days}</dd>
              </div>
            </dl>
            <p className="mt-6 text-sm leading-6 text-white/75">
              Rough calculation from your inputs. Actual time saved depends on
              your workflow and review steps.
            </p>
            <Link
              href={estimateContactHref({ workflow, people, hours, sector })}
              className="btn btn-light mt-6 w-full"
            >
              Send this estimate & book a call →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
