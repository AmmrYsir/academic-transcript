import { Component } from 'solid-js';
import { StudentInfo } from '../types';

interface TopAppBarProps {
  student: StudentInfo;
  onPrint: () => void;
}

export const TopAppBar: Component<TopAppBarProps> = (props) => {
  return (
    <header class="bg-surface dark:bg-surface-dim docked full-width top-0 border-b-2 border-primary dark:border-primary-container z-50 sticky">
      <div class="flex justify-between items-center w-full px-gutter py-stack-md max-w-[1200px] mx-auto">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-primary flex items-center justify-center rounded-lg">
            <span class="material-symbols-outlined text-white text-3xl">account_balance</span>
          </div>
          <div class="flex flex-col">
            <h1 class="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed uppercase tracking-wider">
              OFFICIAL ACADEMIC RECORD
            </h1>
            <p class="font-caption text-caption text-secondary">INSTITUTIONAL REGISTRAR OFFICE</p>
          </div>
        </div>
        <div class="hidden md:flex items-center gap-6 top-bar-actions">
          <div class="flex gap-2">
            <button
              class="p-2 text-primary hover:bg-surface-container-low transition-colors cursor-pointer active:opacity-80"
              onClick={props.onPrint}
              title="Print Document"
            >
              <span class="material-symbols-outlined">print</span>
            </button>
            <button
              class="p-2 text-primary hover:bg-surface-container-low transition-colors cursor-pointer active:opacity-80"
              onClick={props.onPrint}
              title="Download Transcript"
            >
              <span class="material-symbols-outlined">download</span>
            </button>
            <button
              class="p-2 text-primary hover:bg-surface-container-low transition-colors cursor-pointer active:opacity-80"
              title="Share Record"
            >
              <span class="material-symbols-outlined">share</span>
            </button>
          </div>
          <div class="flex items-center gap-3 border-l border-outline-variant pl-6">
            <div class="text-right">
              <p class="font-body-md text-sm font-bold text-primary">{props.student.name}</p>
              <p class="font-caption text-[10px] text-secondary">ID: {props.student.studentId}</p>
            </div>
            <img
              alt="Student Profile Photo"
              class="w-10 h-10 rounded-full border border-outline-variant object-cover"
              src={props.student.avatarUrl}
            />
          </div>
        </div>
      </div>
    </header>
  );
};
