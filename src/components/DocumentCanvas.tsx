import { Component, For } from 'solid-js';
import { StudentInfo, SemesterData } from '../types';
import { SemesterSection } from './SemesterSection';
import { SignaturesBlock } from './SignaturesBlock';

interface DocumentCanvasProps {
	student: StudentInfo;
	semesters: SemesterData[];
}

export const DocumentCanvas: Component<DocumentCanvasProps> = (props) => {
	return (
		<div class="document-canvas p-stack-lg border border-outline-variant relative overflow-hidden">
			{/* Watermark Logo */}
			<div class="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
				<span class="material-symbols-outlined text-[400px]">account_balance</span>
			</div>

			{/* Document Header */}
			<div class="border-b-2 border-primary pb-stack-md mb-stack-lg flex justify-between items-end relative z-10">
				<div>
					<h2 class="font-headline-xl text-headline-xl text-primary mb-2">Academic Transcript</h2>
					<div class="grid grid-cols-1 gap-x-12 gap-y-1">
						<p class="font-caption text-secondary">
							<span class="font-bold text-on-surface">Student Name:</span> {props.student.name}
						</p>
						<p />
						<p class="font-caption text-secondary">
							<span class="font-bold text-on-surface">Program:</span> {props.student.program}
						</p>
					</div>
				</div>
			</div>

			{/* Render Semesters */}
			<For each={props.semesters}>
				{(semester) => <SemesterSection semester={semester} />}
			</For>

			{/* Signatures & Seal */}
			{/* <SignaturesBlock /> */}
		</div>
	);
};
