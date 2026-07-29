import { Component, For } from 'solid-js';
import { AcademicYearData } from '../types';

interface SideNavBarProps {
  years: AcademicYearData[];
  selectedYearId: string;
  onSelectYear: (id: string) => void;
  program: string;
}

export const SideNavBar: Component<SideNavBarProps> = (props) => {
  return (
    <aside class="side-nav hidden md:flex flex-col h-[calc(100vh-80px)] py-gutter w-64 fixed left-0 border-r border-outline-variant bg-surface-container-low dark:bg-surface-container sticky top-20 overflow-y-auto">
      <div class="px-6 mb-8">
        <h3 class="font-headline-md text-headline-md text-primary">Transcript Index</h3>
        <p class="font-data-table-header text-data-table-header text-on-surface-variant">Quick Jump by Year</p>
      </div>
      <nav class="flex flex-col gap-1">
        <For each={props.years}>
          {(year) => {
            const isSelected = year.id === props.selectedYearId;
            return (
              <a
                class={`flex items-center gap-3 px-6 py-3 transition-all duration-150 ease-in-out cursor-pointer ${
                  isSelected
                    ? 'text-primary dark:text-primary-fixed font-bold border-l-4 border-primary dark:border-primary-fixed bg-surface-container-high dark:bg-surface-container-highest'
                    : 'text-on-surface-variant dark:text-on-secondary-fixed-variant hover:bg-surface-container dark:hover:bg-on-primary-container hover:text-primary'
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  props.onSelectYear(year.id);
                }}
                href={`#${year.id}`}
              >
                <span class="material-symbols-outlined">{year.iconName}</span>
                <span class="font-data-table-header text-data-table-header">{year.label}</span>
              </a>
            );
          }}
        </For>
      </nav>
      <div class="mt-auto px-6">
        <div class="p-4 bg-primary-container rounded-lg text-white">
          <p class="font-caption text-[10px] uppercase tracking-widest mb-1 opacity-70">Current Program</p>
          <p class="font-body-md font-bold leading-tight">{props.program}</p>
        </div>
      </div>
    </aside>
  );
};
