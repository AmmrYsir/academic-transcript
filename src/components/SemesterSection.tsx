import { Component, For } from 'solid-js';
import { SemesterData } from '../types';

interface SemesterSectionProps {
  semester: SemesterData;
}

export const SemesterSection: Component<SemesterSectionProps> = (props) => {
  return (
    <section class="mb-12 relative z-10">
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-headline-md text-headline-md text-primary">{props.semester.title}</h3>
        <span class="px-3 py-1 bg-surface-container-highest text-primary font-bold text-xs rounded">
          {props.semester.status}
        </span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-container-low border-b border-outline">
              <th class="py-3 px-4 font-data-table-header text-data-table-header text-on-surface uppercase">Code</th>
              <th class="py-3 px-4 font-data-table-header text-data-table-header text-on-surface uppercase">Subject Description</th>
              <th class="py-3 px-4 font-data-table-header text-data-table-header text-on-surface uppercase text-center">Grade</th>
              <th class="py-3 px-4 font-data-table-header text-data-table-header text-on-surface uppercase text-center">Credit</th>
              <th class="py-3 px-4 font-data-table-header text-data-table-header text-on-surface uppercase text-center">Points</th>
            </tr>
          </thead>
          <tbody class="font-data-cell text-data-cell divide-y divide-outline-variant">
            <For each={props.semester.courses}>
              {(course) => (
                <tr class="hover:bg-surface-container transition-colors cursor-pointer">
                  <td class="py-2 px-4 font-bold text-primary">{course.code}</td>
                  <td class="py-2 px-4">{course.subjectDescription}</td>
                  <td class="py-2 px-4 text-center">
                    <span class={`grading-badge ${course.gradeBadgeClass || 'text-primary bg-primary-fixed-dim border-primary'}`}>
                      {course.grade}
                    </span>
                  </td>
                  <td class="py-2 px-4 text-center">{course.credit.toFixed(1)}</td>
                  <td class="py-2 px-4 text-center">{course.points.toFixed(1)}</td>
                </tr>
              )}
            </For>
          </tbody>
          <tfoot>
            <tr class="bg-surface-container-highest font-bold">
              <td class="py-3 px-4 text-right font-data-table-header text-data-table-header" colspan="3">
                SEMESTER TOTALS:
              </td>
              <td class="py-3 px-4 text-center font-data-cell text-data-cell">
                {props.semester.semesterTotals.credit.toFixed(1)}
              </td>
              <td class="py-3 px-4 text-center font-data-cell text-data-cell">
                {props.semester.semesterTotals.points.toFixed(1)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div class="mt-4 flex justify-end gap-12 border-t border-dashed border-outline-variant pt-3">
        <div class="text-right">
          <p class="font-caption text-secondary">Semester GPA</p>
          <p class="font-headline-md text-primary">{props.semester.semesterGpa.toFixed(2)}</p>
        </div>
        <div class="text-right">
          <p class="font-caption text-secondary">Cumulative GPA</p>
          <p class="font-headline-md text-primary">{props.semester.cumulativeGpa.toFixed(2)}</p>
        </div>
      </div>
    </section>
  );
};
